import { NextResponse } from "next/server";
import { getRelatedNews, newsUsesMock } from "@/lib/news";

export const revalidate = 3600; // 1h — aligns with NEWS_TTL default.

export async function GET() {
  const news = await getRelatedNews(8);
  return NextResponse.json({ mock: newsUsesMock(), news });
}
