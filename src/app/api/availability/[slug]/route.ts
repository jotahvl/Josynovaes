import { NextResponse } from "next/server";
import { getPropertyBySlug } from "@/data/properties";
import { fetchPropertyAvailability } from "@/lib/availability";

export async function GET(
  _request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const property = getPropertyBySlug(slug);

  if (!property) {
    return NextResponse.json({ error: "Imóvel não encontrado" }, { status: 404 });
  }

  const data = await fetchPropertyAvailability(slug);
  return NextResponse.json(data, {
    headers: {
      "Cache-Control": data.synced
        ? "public, s-maxage=900, stale-while-revalidate=1800"
        : "no-store",
    },
  });
}
