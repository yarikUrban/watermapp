import { getAreasResponse } from "@/entities/areas/api/mockAreas";

export async function GET() {
  return Response.json(getAreasResponse(), {
    headers: { "Cache-Control": "no-store" },
  });
}
