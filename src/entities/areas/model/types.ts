export type Coordinates = [longitude: number, latitude: number];

export type IndexLevel = "Низкий" | "Средний" | "Высокий";

/** Relative demo index normalized to the [0, 1] interval. */
export type AreaCoefficient = {
  coefficient: number;
  level: IndexLevel;
  explanation: string;
};

export type HousingSummary = {
  averagePricePerSquareMeterKzt: number;
  minimumPricePerSquareMeterKzt: number;
  maximumPricePerSquareMeterKzt: number;
  averageBuildYear: number;
  predominantMaterial: string;
};

export type UtilityFrequency = {
  planned: AreaCoefficient;
  unplanned: AreaCoefficient;
};

export type UtilitiesSummary = {
  water: UtilityFrequency;
  electricity: UtilityFrequency;
};

export type PoiSummary = {
  parks: AreaCoefficient;
  schools: AreaCoefficient;
  healthcare: AreaCoefficient;
};

export type DistrictSummary = {
  id: string;
  name: string;
  shortName: string;
  color: string;
  center: Coordinates;
  /** MultiPolygon coordinates: polygon -> ring -> [longitude, latitude]. */
  polygon: Coordinates[][][];
  description: string;
  housing: HousingSummary;
  traffic: AreaCoefficient;
  outages: UtilitiesSummary;
  poi: PoiSummary;
};

export type DistrictDetail = DistrictSummary;

export type AreasResponse = {
  mode: "demo";
  updatedAt: string;
  areas: DistrictSummary[];
};

export type AreaResponse = {
  mode: "demo";
  updatedAt: string;
  area: DistrictDetail;
};
