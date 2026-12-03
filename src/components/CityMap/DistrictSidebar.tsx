"use client";

import {
  Activity,
  Building2,
  CalendarDays,
  CarFront,
  Droplets,
  HeartPulse,
  MapPinned,
  Zap,
  Trees,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import type {
  AreaCoefficient,
  DistrictDetail,
  DistrictSummary,
  UtilityFrequency,
} from "@/entities/areas/model/types";

type Props = {
  areas: DistrictSummary[];
  area: DistrictDetail | null;
  selectedAreaId: string | null;
  isLoading: boolean;
  error: string | null;
  onSelectArea: (id: string) => void;
};

const money = (value: number) =>
  new Intl.NumberFormat("ru-RU").format(value) + " ₸";

function HousingMetric({
  icon: Icon,
  label,
  value,
  detail,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <article className="rounded-2xl border border-[#e9eee9] bg-white/90 p-3.5 shadow-[0_3px_12px_rgba(28,53,40,.035)]">
      <div className="mb-2 flex items-center gap-2 text-[#728078]">
        <Icon className="size-4 text-[#43836a]" aria-hidden="true" />
        <span className="text-[10px] font-semibold uppercase tracking-[.1em]">
          {label}
        </span>
      </div>
      <p className="text-[17px] font-semibold leading-tight tracking-[-.03em] text-[#1c3026]">
        {value}
      </p>
      <p className="mt-1 text-[10px] text-[#89948d]">{detail}</p>
    </article>
  );
}

function CoefficientMeter({
  label,
  indicator,
  goodWhenHigh = false,
  compact = false,
}: {
  label: string;
  indicator: AreaCoefficient;
  goodWhenHigh?: boolean;
  compact?: boolean;
}) {
  const tone = goodWhenHigh
    ? "bg-gradient-to-r from-[#b6d98c] to-[#4e9e70]"
    : "bg-gradient-to-r from-[#7abd92] via-[#e5bb58] to-[#df786c]";
  const value = Math.round(indicator.coefficient * 100);

  return (
    <div
      className={
        compact
          ? "min-w-0 flex-1"
          : "rounded-2xl border border-[#e6ede7] bg-white/80 p-3.5"
      }
    >
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="truncate text-[11px] font-medium text-[#647269]">
          {label}
        </span>
        <span className="shrink-0 text-[10px] font-semibold text-[#52685b]">
          {indicator.level}
        </span>
      </div>
      <div
        className="h-2 overflow-hidden rounded-full bg-[#e9efea]"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div
          className={"h-full rounded-full " + tone}
          style={{ width: value + "%" }}
        />
      </div>
      {!compact && (
        <p className="mt-2 text-[10px] leading-4 text-[#88938c]">
          {indicator.explanation}
        </p>
      )}
    </div>
  );
}

function UtilityCard({
  icon: Icon,
  title,
  frequency,
}: {
  icon: LucideIcon;
  title: string;
  frequency: UtilityFrequency;
}) {
  return (
    <article className="rounded-2xl border border-[#e6ede7] bg-white/80 p-3.5">
      <div className="mb-3 flex items-center gap-2">
        <span className="flex size-8 items-center justify-center rounded-xl bg-[#edf4ef] text-[#43836a]">
          <Icon className="size-4" aria-hidden="true" />
        </span>
        <h4 className="text-[12px] font-semibold text-[#33473b]">{title}</h4>
      </div>
      <div className="space-y-3">
        <CoefficientMeter
          label="Плановые"
          indicator={frequency.planned}
          compact
        />
        <CoefficientMeter
          label="Аварийные"
          indicator={frequency.unplanned}
          compact
        />
      </div>
    </article>
  );
}

function SectionHeading({
  icon: Icon,
  title,
  detail,
}: {
  icon: LucideIcon;
  title: string;
  detail?: string;
}) {
  return (
    <div className="mb-2.5 flex items-center gap-2">
      <Icon className="size-4 text-[#43836a]" aria-hidden="true" />
      <div>
        <h3 className="text-[14px] font-semibold text-[#25382d]">{title}</h3>
        {detail && (
          <p className="mt-0.5 text-[10px] text-[#8a958d]">{detail}</p>
        )}
      </div>
    </div>
  );
}

export function DistrictSidebar({
  areas,
  area,
  selectedAreaId,
  isLoading,
  error,
  onSelectArea,
}: Props) {
  const poiItems: Array<{
    label: string;
    icon: LucideIcon;
    indicator: AreaCoefficient;
  }> = area
    ? [
        {
          label: "Парки и зелёные зоны",
          icon: Trees,
          indicator: area.poi.parks,
        },
        {
          label: "Школы и образование",
          icon: GraduationCap,
          indicator: area.poi.schools,
        },
        { label: "Медицина", icon: HeartPulse, indicator: area.poi.healthcare },
      ]
    : [];

  return (
    <aside className="city-panel absolute inset-x-0 bottom-0 z-[100] flex max-h-[82dvh] flex-col overflow-hidden rounded-t-[26px] border border-white/80 bg-[#f8faf8]/95 shadow-[0_-14px_50px_rgba(21,46,32,.16)] backdrop-blur-2xl sm:inset-y-4 sm:left-auto sm:right-4 sm:w-[390px] sm:max-h-none sm:rounded-[26px] sm:shadow-[0_18px_55px_rgba(23,43,32,.18)]">
      <div className="shrink-0 border-b border-[#e8eee8] px-4 pb-3 pt-4 sm:px-5 sm:pt-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-[#e7f2eb] text-[#23715c]">
              <MapPinned className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[9px] font-bold uppercase tracking-[.18em] text-[#829188]">
                Алматы · городская карта
              </p>
              <h1 className="truncate text-[20px] font-semibold tracking-[-.04em] text-[#1b3026]">
                Районы города
              </h1>
            </div>
          </div>
        </div>

        <div
          className="mt-4 grid grid-cols-4 gap-1.5"
          aria-label="Выбрать район"
        >
          {areas.map((item) => {
            const selected = item.id === selectedAreaId;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => onSelectArea(item.id)}
                className={
                  "flex min-w-0 items-center gap-1.5 rounded-xl border px-2 py-2 text-left transition " +
                  (selected
                    ? "border-[#b8cfc0] bg-[#edf5ef] shadow-sm"
                    : "border-transparent bg-white/70 hover:border-[#e2eae3] hover:bg-white")
                }
              >
                <span
                  className="size-2.5 shrink-0 rounded-full ring-2 ring-white"
                  style={{ backgroundColor: item.color }}
                />
                <span className="truncate text-[10px] font-semibold text-[#526359]">
                  {item.shortName}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-6 pt-4 scrollbar-hide sm:px-5">
        {error ? (
          <div className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
            {error}
          </div>
        ) : isLoading && !area ? (
          <div className="space-y-3" aria-label="Загружаем район">
            <div className="h-20 animate-pulse rounded-2xl bg-[#e9efea]" />
            <div className="grid grid-cols-2 gap-2">
              <div className="h-24 animate-pulse rounded-2xl bg-[#e9efea]" />
              <div className="h-24 animate-pulse rounded-2xl bg-[#e9efea]" />
            </div>
          </div>
        ) : area ? (
          <div className="space-y-4">
            <section>
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: area.color }}
                />
                <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-[#7c8a80]">
                  Выбранный район
                </p>
              </div>
              <h2 className="mt-1 text-[22px] font-semibold tracking-[-.045em] text-[#1b3026]">
                {area.name}
              </h2>
              <p className="mt-1.5 text-[12px] leading-5 text-[#738078]">
                {area.description}
              </p>
            </section>

            <section aria-label="Сводка по жилью">
              <SectionHeading
                icon={Building2}
                title="Жильё"
                detail="Демо-диапазоны цены за квадратный метр"
              />
              <div className="grid grid-cols-2 gap-2">
                <HousingMetric
                  icon={Activity}
                  label="Средняя цена"
                  value={money(area.housing.averagePricePerSquareMeterKzt)}
                  detail="за м²"
                />
                <HousingMetric
                  icon={CalendarDays}
                  label="Средний год"
                  value={String(area.housing.averageBuildYear)}
                  detail="постройки фонда"
                />
                <HousingMetric
                  icon={Activity}
                  label="Минимальная"
                  value={money(area.housing.minimumPricePerSquareMeterKzt)}
                  detail="за м²"
                />
                <HousingMetric
                  icon={Activity}
                  label="Максимальная"
                  value={money(area.housing.maximumPricePerSquareMeterKzt)}
                  detail="за м²"
                />
              </div>
              <p className="mt-2 text-[10px] text-[#89948d]">
                Чаще встречающийся материал:{" "}
                <span className="font-semibold text-[#647269]">
                  {area.housing.predominantMaterial}
                </span>
              </p>
            </section>

            <section>
              <SectionHeading
                icon={CarFront}
                title="Пробки"
                detail="Относительная загруженность района"
              />
              <CoefficientMeter
                label="Коэффициент загруженности"
                indicator={area.traffic}
              />
            </section>

            <section>
              <SectionHeading
                icon={Droplets}
                title="Отключения"
                detail="Оценка частоты, без вымышленных адресов и дат"
              />
              <div className="grid grid-cols-2 gap-2">
                <UtilityCard
                  icon={Droplets}
                  title="Вода"
                  frequency={area.outages.water}
                />
                <UtilityCard
                  icon={Zap}
                  title="Электричество"
                  frequency={area.outages.electricity}
                />
              </div>
              <p className="mt-2 text-[10px] leading-4 text-[#89948d]">
                Даты и конкретные адреса появятся после подключения оперативных
                источников.
              </p>
            </section>

            <section>
              <SectionHeading
                icon={MapPinned}
                title="POI · доступность"
                detail="Относительная обеспеченность объектами"
              />
              <div className="space-y-2">
                {poiItems.map((item) => (
                  <CoefficientMeter
                    key={item.label}
                    label={item.label}
                    indicator={item.indicator}
                    goodWhenHigh
                  />
                ))}
              </div>
            </section>

            <p className="rounded-xl bg-[#eef3ee] px-3 py-2.5 text-[10px] leading-4 text-[#718077]">
              Все показатели сейчас демонстрационные, не являются сведениями
              служб или рыночной статистикой и должны быть заменены данными из
              источников.
            </p>
          </div>
        ) : (
          <div className="rounded-2xl border border-[#e9eee9] bg-white p-4 text-sm text-[#758178]">
            Выберите район на карте или в списке выше.
          </div>
        )}
      </div>
    </aside>
  );
}
