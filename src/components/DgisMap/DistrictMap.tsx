"use client";

import { useEffect, useRef, useState } from "react";
import { load } from "@2gis/mapgl";
import { CarFront, Droplets, House, Layers3, Trees, GraduationCap, HeartPulse } from "lucide-react";
import type { Coordinates, DistrictSummary } from "@/entities/areas/model/types";
import { MapLoader } from "./MapLoader";

type MapMetric = "districts" | "traffic" | "water" | "housing" | "parks" | "schools" | "healthcare";

const metricOptions: Array<{ id: MapMetric; label: string; Icon: typeof Layers3 }> = [
  { id: "districts", label: "Обычное", Icon: Layers3 },
  { id: "traffic", label: "Пробки", Icon: CarFront },
  { id: "water", label: "Отключения воды", Icon: Droplets },
  { id: "housing", label: "Цена за м²", Icon: House },
  { id: "parks", label: "POI · парки", Icon: Trees },
  { id: "schools", label: "POI · школы", Icon: GraduationCap },
  { id: "healthcare", label: "POI · медицина", Icon: HeartPulse },
];

function interpolateColor(value: number) {
  const stops = ["#20a86b", "#f1bd4b", "#e45b50"];
  const position = Math.min(1, Math.max(0, value)) * (stops.length - 1);
  const start = Math.floor(position);
  const end = Math.min(stops.length - 1, start + 1);
  const amount = position - start;
  const channel = (index: number) => {
    const from = Number.parseInt(stops[start].slice(index, index + 2), 16);
    const to = Number.parseInt(stops[end].slice(index, index + 2), 16);
    return Math.round(from + (to - from) * amount).toString(16).padStart(2, "0");
  };
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}

function getMetricValue(area: DistrictSummary, metric: MapMetric) {
  switch (metric) {
    case "traffic":
      return area.traffic.coefficient;
    case "water":
      return (area.outages.water.planned.coefficient + area.outages.water.unplanned.coefficient) / 2;
    case "housing":
    case "districts":
      return null;
    case "parks":
      return area.poi.parks.coefficient;
    case "schools":
      return area.poi.schools.coefficient;
    case "healthcare":
      return area.poi.healthcare.coefficient;
  }
}

type MapGLApi = Awaited<ReturnType<typeof load>>;
type MapInstance = InstanceType<MapGLApi["Map"]>;

type Props = {
  areas: DistrictSummary[];
  selectedAreaId: string | null;
  focus: { coordinates: Coordinates; zoom: number } | null;
  onSelectArea: (id: string) => void;
};

export function DistrictMap({
  areas,
  selectedAreaId,
  focus,
  onSelectArea,
}: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapInstance | null>(null);
  const apiRef = useRef<MapGLApi | null>(null);
  const districtObjectsRef = useRef<Array<{ destroy: () => void }>>([]);
  const [isMapReady, setIsMapReady] = useState(false);
  const [isMapLoaded, setIsMapLoaded] = useState(false);
  const [styleRevision, setStyleRevision] = useState(0);
  const [mapError, setMapError] = useState<string | null>(null);
  const [activeMetric, setActiveMetric] = useState<MapMetric>("districts");

  useEffect(() => {
    let cancelled = false;
    let createdMap: MapInstance | null = null;

    async function initializeMap() {
      try {
        const api = await load();
        if (cancelled || !containerRef.current) return;

        const map = new api.Map(containerRef.current, {
          center: [76.91, 43.245],
          zoom: 10.4,
          zoomControl: true,
          rotation: 0,
          pitch: 0,
          disablePitchByUserInteraction: true,
          disableRotationByUserInteraction: true,
          key: process.env.NEXT_PUBLIC_2GIS_MAPGL_KEY!,
        });

        map.on("styleload", () => {
          if (cancelled) return;
          setIsMapLoaded(true);
          setMapError(null);
          setStyleRevision((revision) => revision + 1);
        });
        map.on("styleloaderror", () => {
          if (!cancelled) {
            setMapError("Не удалось загрузить карту. Проверьте ключ 2GIS MapGL.");
          }
        });

        createdMap = map;
        mapRef.current = map;
        apiRef.current = api;
        setMapError(null);
        setIsMapReady(true);
      } catch {
        if (!cancelled) {
          setMapError("Не удалось подключить карту 2GIS. Проверьте API-ключ.");
        }
      }
    }

    void initializeMap();

    return () => {
      cancelled = true;
      districtObjectsRef.current.forEach((object) => object.destroy());
      districtObjectsRef.current = [];
      createdMap?.destroy();
      if (mapRef.current === createdMap) {
        mapRef.current = null;
        apiRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const map = mapRef.current;
    const container = containerRef.current;
    if (!map || !container || !isMapReady) return;

    let frame = 0;
    const resize = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => map.invalidateSize());
    };
    const observer = new ResizeObserver(resize);
    observer.observe(container);
    window.addEventListener("resize", resize);
    window.addEventListener("orientationchange", resize);
    resize();

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("orientationchange", resize);
      cancelAnimationFrame(frame);
    };
  }, [isMapReady]);

  useEffect(() => {
    const map = mapRef.current;
    const api = apiRef.current;
    if (!map || !api || styleRevision === 0 || areas.length === 0) return;

    districtObjectsRef.current.forEach((object) => object.destroy());
    districtObjectsRef.current = [];

    const prices = areas.map((area) => area.housing.averagePricePerSquareMeterKzt);
    const minimumPrice = Math.min(...prices);
    const maximumPrice = Math.max(...prices);

    for (const area of areas) {
      const isSelected = area.id === selectedAreaId;
      const value = getMetricValue(area, activeMetric);
      const metricColor = activeMetric === "housing"
        ? interpolateColor(maximumPrice === minimumPrice ? 0.5 : (area.housing.averagePricePerSquareMeterKzt - minimumPrice) / (maximumPrice - minimumPrice))
        : value === null
          ? area.color
          : interpolateColor(activeMetric === "parks" || activeMetric === "schools" || activeMetric === "healthcare" ? 1 - value : value);
      for (const polygonCoordinates of area.polygon) {
        const polygon = new api.Polygon(map, {
          coordinates: polygonCoordinates,
          color: metricColor + (isSelected ? "75" : "45"),
          strokeColor: metricColor,
          strokeWidth: isSelected ? 3 : 2,
          zIndex: isSelected ? 4 : 1,
          interactive: true,
        });
        polygon.on("click", () => onSelectArea(area.id));
        districtObjectsRef.current.push(polygon);
      }

      const label = new api.Label(map, {
        coordinates: area.center,
        relativeAnchor: [0.5, 0.5],
        text: area.shortName,
        color: "#19352d",
        fontSize: 12,
        haloRadius: 3,
        haloColor: "#ffffff",
        zIndex: isSelected ? 6 : 3,
        interactive: true,
      });
      label.on("click", () => onSelectArea(area.id));
      districtObjectsRef.current.push(label);
    }

    return () => {
      districtObjectsRef.current.forEach((object) => object.destroy());
      districtObjectsRef.current = [];
    };
  }, [activeMetric, areas, isMapReady, onSelectArea, selectedAreaId, styleRevision]);

  useEffect(() => {
    if (!focus || !mapRef.current) return;
    mapRef.current.setCenter(focus.coordinates);
    mapRef.current.setZoom(focus.zoom);
  }, [focus, isMapReady]);

  return (
    <div className="absolute inset-0 overflow-hidden bg-[#e7eee8]">
      <div ref={containerRef} className="absolute inset-0" />
      {!isMapLoaded && !mapError && (
        <div className="absolute inset-0 z-10">
          <MapLoader />
        </div>
      )}
      {mapError && (
        <div className="absolute inset-x-4 top-20 z-20 mx-auto max-w-lg rounded-2xl border border-amber-200 bg-white/95 px-4 py-3 text-sm text-amber-900 shadow-xl sm:top-5 sm:left-5 sm:right-auto">
          {mapError}
        </div>
      )}
      {isMapLoaded && (
        <section className="absolute left-3 top-[4.5rem] z-20 w-[min(15rem,calc(100%-1.5rem))] rounded-2xl border border-white/80 bg-white/95 p-3 shadow-xl backdrop-blur-md sm:left-5 sm:top-20" aria-label="Фильтры карты">
          <div className="mb-2 flex items-center gap-2 px-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#728178]">
            <Layers3 size={14} /> Слои карты
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            {metricOptions.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                aria-pressed={activeMetric === id}
                onClick={() => setActiveMetric(id)}
                className={`flex min-h-9 items-center gap-1.5 rounded-xl px-2 py-2 text-left text-[11px] font-medium leading-tight transition-colors ${activeMetric === id ? "bg-[#244d3b] text-white shadow-sm" : "bg-[#f2f5f1] text-[#52645a] hover:bg-[#e6eee7]"}`}
              >
                <Icon size={14} className="shrink-0" />
                <span>{label}</span>
              </button>
            ))}
          </div>
          {activeMetric !== "districts" && (
            <div className="mt-2 border-t border-[#edf0ed] pt-2">
              <div className="h-2 rounded-full" style={{ background: activeMetric === "parks" || activeMetric === "schools" || activeMetric === "healthcare" ? "linear-gradient(90deg,#e45b50,#f1bd4b,#20a86b)" : "linear-gradient(90deg,#20a86b,#f1bd4b,#e45b50)" }} />
              <div className="mt-1 flex justify-between text-[10px] text-[#829087]"><span>{activeMetric === "parks" || activeMetric === "schools" || activeMetric === "healthcare" ? "Ниже доступность" : "Ниже показатель"}</span><span>{activeMetric === "parks" || activeMetric === "schools" || activeMetric === "healthcare" ? "Выше доступность" : "Выше показатель"}</span></div>
              {(activeMetric === "parks" || activeMetric === "schools" || activeMetric === "healthcare") && <p className="mt-1 text-[10px] leading-snug text-[#829087]">Индекс доступности POI, не фактическое число объектов.</p>}
            </div>
          )}
        </section>
      )}
      {isMapLoaded && (
        <div className="absolute bottom-5 left-4 z-10 flex flex-col gap-1 rounded-2xl border border-white/80 bg-white/90 px-3 py-2 text-xs font-medium text-[#35483c] shadow-lg backdrop-blur sm:bottom-6 sm:left-6">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-[#78a8e8]" />
            Цветные границы показывают районы
          </div>
          <a className="pl-[18px] text-[10px] font-normal text-[#718178] underline decoration-[#b7c3ba] underline-offset-2" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">
            © OpenStreetMap contributors · ODbL
          </a>
        </div>
      )}
    </div>
  );
}
