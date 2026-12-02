"use client";

import { useCallback, useEffect, useState } from "react";
import { fetchArea, fetchAreas } from "@/entities/areas/api/client";
import type {
  Coordinates,
  DistrictDetail,
  DistrictSummary,
} from "@/entities/areas/model/types";
import { DistrictMap } from "@/components/DgisMap/DistrictMap";
import { DistrictSidebar } from "./DistrictSidebar";

export function CityMapExperience() {
  const [areas, setAreas] = useState<DistrictSummary[]>([]);
  const [selectedAreaId, setSelectedAreaId] = useState<string | null>("almaly");
  const [area, setArea] = useState<DistrictDetail | null>(null);
  const [focus, setFocus] = useState<{
    coordinates: Coordinates;
    zoom: number;
  } | null>(null);
  const [isAreasLoading, setIsAreasLoading] = useState(true);
  const [isAreaLoading, setIsAreaLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetchAreas(controller.signal)
      .then((response) => {
        setAreas(response.areas);
        setSelectedAreaId((current) => current ?? response.areas[0]?.id ?? null);
      })
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            reason instanceof Error
              ? reason.message
              : "Не удалось загрузить районы.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsAreasLoading(false);
      });

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (!selectedAreaId) {
      setArea(null);
      return;
    }

    const controller = new AbortController();
    setIsAreaLoading(true);
    setError(null);
    fetchArea(selectedAreaId, controller.signal)
      .then((response) => setArea(response.area))
      .catch((reason: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            reason instanceof Error
              ? reason.message
              : "Не удалось загрузить данные района.",
          );
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setIsAreaLoading(false);
      });

    return () => controller.abort();
  }, [selectedAreaId]);

  const handleSelectArea = useCallback(
    (id: string) => {
      setSelectedAreaId(id);
      setArea(null);
      const selected = areas.find((item) => item.id === id);
      if (selected) setFocus({ coordinates: selected.center, zoom: 10.8 });
    },
    [areas],
  );

  return (
    <main className="relative h-dvh min-h-dvh w-full overflow-hidden bg-[#e7eee8]">
      <DistrictMap
        areas={areas}
        selectedAreaId={selectedAreaId}
        focus={focus}
        onSelectArea={handleSelectArea}
      />
      <DistrictSidebar
        areas={areas}
        area={area}
        selectedAreaId={selectedAreaId}
        isLoading={isAreasLoading || isAreaLoading}
        error={error}
        onSelectArea={handleSelectArea}
      />
    </main>
  );
}
