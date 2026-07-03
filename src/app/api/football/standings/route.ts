import { NextResponse } from "next/server";
import { getStandings, footballUsesMock } from "@/lib/football";

export const revalidate = 43200; // 12h — standings change slowly.

export async function GET() {
  const standings = await getStandings();
  return NextResponse.json({ mock: footballUsesMock(), standings });
}
