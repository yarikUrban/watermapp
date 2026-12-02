import type { AreaResponse, AreasResponse } from "../model/types";

export async function fetchAreas(signal?: AbortSignal): Promise<AreasResponse> {
  const response = await fetch("/api/areas", { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Не удалось загрузить список районов.");
  return (await response.json()) as AreasResponse;
}

export async function fetchArea(
  id: string,
  signal?: AbortSignal,
): Promise<AreaResponse> {
  const response = await fetch(`/api/areas/${encodeURIComponent(id)}`, {
    signal,
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Не удалось загрузить данные района.");
  return (await response.json()) as AreaResponse;
}
