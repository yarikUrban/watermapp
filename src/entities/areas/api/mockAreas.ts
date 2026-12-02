import type {
  AreaCoefficient,
  AreaResponse,
  AreasResponse,
  Coordinates,
  DistrictSummary,
  IndexLevel,
} from "../model/types";
import districtBoundaries from "./almaty-districts.geo.json";

function districtGeometry(nameRu: string) {
  const feature = districtBoundaries.features.find(
    (item) => item.properties.nameRu === nameRu,
  );
  if (!feature) throw new Error(`Missing open boundary for ${nameRu}`);

  return {
    center: feature.properties.labelCenter as Coordinates,
    polygon: feature.geometry.coordinates.map((polygon) =>
      polygon.map((ring) =>
        ring.map(([longitude, latitude]) => [longitude, latitude] as Coordinates),
      ),
    ),
  };
}

function indicator(
  coefficient: number,
  level: IndexLevel,
  explanation: string,
): AreaCoefficient {
  return { coefficient, level, explanation };
}

const DISTRICTS: DistrictSummary[] = [
  {
    id: "almaly",
    name: "Алмалинский район",
    shortName: "Алмалы",
    color: "#E99A65",
    ...districtGeometry("Алмалинский район"),
    description: "Центральная часть города с плотной исторической застройкой, деловыми кварталами и большим выбором повседневных сервисов.",
    housing: {
      averagePricePerSquareMeterKzt: 728000,
      minimumPricePerSquareMeterKzt: 485000,
      maximumPricePerSquareMeterKzt: 1120000,
      averageBuildYear: 2001,
      predominantMaterial: "Кирпич",
    },
    traffic: indicator(0.78, "Высокий", "Загруженность обычно возрастает в часы пик."),
    outages: {
      water: {
        planned: indicator(0.46, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.28, "Низкий", "Демонстрационная оценка аварийной частоты."),
      },
      electricity: {
        planned: indicator(0.39, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.24, "Низкий", "Демонстрационная оценка аварийной частоты."),
      },
    },
    poi: {
      parks: indicator(0.72, "Высокий", "Относительная доступность зелёных зон."),
      schools: indicator(0.76, "Высокий", "Относительная доступность образовательных объектов."),
      healthcare: indicator(0.7, "Высокий", "Относительная доступность медицинских объектов."),
    },
  },
  {
    id: "auezov",
    name: "Ауэзовский район",
    shortName: "Ауэзов",
    color: "#78A8E8",
    ...districtGeometry("Ауэзовский район"),
    description: "Большой жилой район на западе Алматы с микрорайонами, локальными центрами и развитой сетью общественного транспорта.",
    housing: {
      averagePricePerSquareMeterKzt: 557000,
      minimumPricePerSquareMeterKzt: 365000,
      maximumPricePerSquareMeterKzt: 865000,
      averageBuildYear: 1998,
      predominantMaterial: "Панель",
    },
    traffic: indicator(0.61, "Средний", "Плотнее всего движение на выездах к центру."),
    outages: {
      water: {
        planned: indicator(0.52, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.32, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
      electricity: {
        planned: indicator(0.43, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.27, "Низкий", "Демонстрационная оценка аварийной частоты."),
      },
    },
    poi: {
      parks: indicator(0.56, "Средний", "Относительная доступность зелёных зон."),
      schools: indicator(0.78, "Высокий", "Относительная доступность образовательных объектов."),
      healthcare: indicator(0.67, "Средний", "Относительная доступность медицинских объектов."),
    },
  },
  {
    id: "bostandyk",
    name: "Бостандыкский район",
    shortName: "Бостандык",
    color: "#64B99B",
    ...districtGeometry("Бостандыкский район"),
    description: "Южный район у предгорий с университетскими кампусами, парками, жилыми кварталами и активным строительством.",
    housing: {
      averagePricePerSquareMeterKzt: 796000,
      minimumPricePerSquareMeterKzt: 520000,
      maximumPricePerSquareMeterKzt: 1390000,
      averageBuildYear: 2008,
      predominantMaterial: "Монолит",
    },
    traffic: indicator(0.72, "Высокий", "Высокая нагрузка на магистралях и крупных перекрёстках."),
    outages: {
      water: {
        planned: indicator(0.34, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.2, "Низкий", "Демонстрационная оценка аварийной частоты."),
      },
      electricity: {
        planned: indicator(0.36, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.23, "Низкий", "Демонстрационная оценка аварийной частоты."),
      },
    },
    poi: {
      parks: indicator(0.82, "Высокий", "Относительная доступность зелёных зон."),
      schools: indicator(0.7, "Высокий", "Относительная доступность образовательных объектов."),
      healthcare: indicator(0.79, "Высокий", "Относительная доступность медицинских объектов."),
    },
  },
  {
    id: "medeu",
    name: "Медеуский район",
    shortName: "Медеу",
    color: "#A48AE0",
    ...districtGeometry("Медеуский район"),
    description: "Восточная часть города и предгорья: от центральных улиц до частного сектора и горных маршрутов.",
    housing: {
      averagePricePerSquareMeterKzt: 918000,
      minimumPricePerSquareMeterKzt: 590000,
      maximumPricePerSquareMeterKzt: 1750000,
      averageBuildYear: 2006,
      predominantMaterial: "Монолит",
    },
    traffic: indicator(0.83, "Высокий", "Заметная нагрузка на центральных и восточных выездах."),
    outages: {
      water: {
        planned: indicator(0.31, "Низкий", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.25, "Низкий", "Демонстрационная оценка аварийной частоты."),
      },
      electricity: {
        planned: indicator(0.37, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.29, "Низкий", "Демонстрационная оценка аварийной частоты."),
      },
    },
    poi: {
      parks: indicator(0.91, "Высокий", "Относительная доступность зелёных зон."),
      schools: indicator(0.61, "Средний", "Относительная доступность образовательных объектов."),
      healthcare: indicator(0.62, "Средний", "Относительная доступность медицинских объектов."),
    },
  },
  {
    id: "zhetysu",
    name: "Жетысуский район",
    shortName: "Жетысу",
    color: "#E5C75E",
    ...districtGeometry("Жетысуский район"),
    description: "Северная часть Алматы с жилыми массивами, промышленными площадками и доступом к северным магистралям.",
    housing: {
      averagePricePerSquareMeterKzt: 518000,
      minimumPricePerSquareMeterKzt: 335000,
      maximumPricePerSquareMeterKzt: 790000,
      averageBuildYear: 1997,
      predominantMaterial: "Панель",
    },
    traffic: indicator(0.54, "Средний", "Заторы чаще возникают на выездах и главных улицах."),
    outages: {
      water: {
        planned: indicator(0.58, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.4, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
      electricity: {
        planned: indicator(0.48, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.35, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
    },
    poi: {
      parks: indicator(0.53, "Средний", "Относительная доступность зелёных зон."),
      schools: indicator(0.67, "Средний", "Относительная доступность образовательных объектов."),
      healthcare: indicator(0.57, "Средний", "Относительная доступность медицинских объектов."),
    },
  },
  {
    id: "turksib",
    name: "Турксибский район",
    shortName: "Турксиб",
    color: "#E57986",
    ...districtGeometry("Турксибский район"),
    description: "Северо-восточный район с железнодорожной инфраструктурой, аэропортом и разными типами застройки.",
    housing: {
      averagePricePerSquareMeterKzt: 492000,
      minimumPricePerSquareMeterKzt: 310000,
      maximumPricePerSquareMeterKzt: 760000,
      averageBuildYear: 1995,
      predominantMaterial: "Кирпич",
    },
    traffic: indicator(0.67, "Средний", "Нагрузка возрастает на подъездах к аэропорту и вокзалам."),
    outages: {
      water: {
        planned: indicator(0.61, "Высокий", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.43, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
      electricity: {
        planned: indicator(0.55, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.38, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
    },
    poi: {
      parks: indicator(0.42, "Средний", "Относительная доступность зелёных зон."),
      schools: indicator(0.6, "Средний", "Относительная доступность образовательных объектов."),
      healthcare: indicator(0.51, "Средний", "Относительная доступность медицинских объектов."),
    },
  },
  {
    id: "nauryzbay",
    name: "Наурызбайский район",
    shortName: "Наурызбай",
    color: "#63BFC8",
    ...districtGeometry("Наурызбайский район"),
    description: "Западная окраина города с растущими жилыми кварталами, частной застройкой и новыми жилыми комплексами.",
    housing: {
      averagePricePerSquareMeterKzt: 474000,
      minimumPricePerSquareMeterKzt: 295000,
      maximumPricePerSquareMeterKzt: 780000,
      averageBuildYear: 2013,
      predominantMaterial: "Блок",
    },
    traffic: indicator(0.59, "Средний", "В часы пик загружены направления в центр."),
    outages: {
      water: {
        planned: indicator(0.56, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.39, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
      electricity: {
        planned: indicator(0.52, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.33, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
    },
    poi: {
      parks: indicator(0.65, "Средний", "Относительная доступность зелёных зон."),
      schools: indicator(0.57, "Средний", "Относительная доступность образовательных объектов."),
      healthcare: indicator(0.49, "Средний", "Относительная доступность медицинских объектов."),
    },
  },
  {
    id: "alatau",
    name: "Алатауский район",
    shortName: "Алатау",
    color: "#91B95A",
    ...districtGeometry("Алатауский район"),
    description: "Северо-западный район с жилыми кварталами разного периода, частным сектором и новыми зонами развития.",
    housing: {
      averagePricePerSquareMeterKzt: 451000,
      minimumPricePerSquareMeterKzt: 280000,
      maximumPricePerSquareMeterKzt: 720000,
      averageBuildYear: 2009,
      predominantMaterial: "Блок",
    },
    traffic: indicator(0.48, "Средний", "Нагрузка обычно ниже центральных районов, кроме основных выездов."),
    outages: {
      water: {
        planned: indicator(0.63, "Высокий", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.47, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
      electricity: {
        planned: indicator(0.58, "Средний", "Демонстрационная оценка частоты плановых работ."),
        unplanned: indicator(0.41, "Средний", "Демонстрационная оценка аварийной частоты."),
      },
    },
    poi: {
      parks: indicator(0.48, "Средний", "Относительная доступность зелёных зон."),
      schools: indicator(0.52, "Средний", "Относительная доступность образовательных объектов."),
      healthcare: indicator(0.43, "Средний", "Относительная доступность медицинских объектов."),
    },
  },
];

export function getAreasResponse(now = new Date()): AreasResponse {
  return {
    mode: "demo",
    updatedAt: now.toISOString(),
    areas: DISTRICTS,
  };
}

export function getAreaResponse(
  id: string,
  now = new Date(),
): AreaResponse | null {
  const area = DISTRICTS.find((district) => district.id === id);
  return area ? { mode: "demo", updatedAt: now.toISOString(), area } : null;
}
