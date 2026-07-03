import { NextResponse } from "next/server";
import { getMatches, footballUsesMock } from "@/lib/football";

// Aligns with FOOTBALL_MATCHES_TTL default; the underlying fetch cache is the
// real guard against exceeding the daily API quota.
export const revalidate = 1800;

export async function GET() {
  const matches = await getMatches();
  return NextResponse.json({ mock: footballUsesMock(), matches });
}
