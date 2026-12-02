import { getAreaResponse } from "@/entities/areas/api/mockAreas";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;
  const response = getAreaResponse(id);

  if (!response) {
    return Response.json({ error: "Район не найден" }, { status: 404 });
  }

  return Response.json(response, {
    headers: { "Cache-Control": "no-store" },
  });
}
