import { XMLParser } from "fast-xml-parser";
import type { NewsItem } from "./news-types";
import { MOCK_NEWS } from "./news-mock";

/*
 * "Related News" is sourced from public RSS feeds (no API key, no quota, works
 * in production). US soccer outlets by default; override with NEWS_FEEDS (a
 * comma-separated list of feed URLs). Results are cached via Next's fetch cache
 * and fall back to the last good result / mock data on failure.
 */
type Feed = { name: string; url: string };

const DEFAULT_FEEDS: Feed[] = [
  { name: "ESPN", url: "https://www.espn.com/espn/rss/soccer/news" },
  { name: "CBS Sports", url: "https://www.cbssports.com/rss/headlines/soccer/" },
];

// Boost US-relevant stories to the top of the mixed feed.
const US_TERMS =
  /\b(USMNT|USWNT|MLS|NWSL|U\.?S\.?A?|United States|America\w*|Pulisic|Balogun|Inter Miami|Messi)\b/i;

function ttl(): number {
  return Number(process.env.NEWS_TTL) || 3600; // 1 hour
}

function feeds(): Feed[] {
  const raw = process.env.NEWS_FEEDS?.trim();
  if (!raw) return DEFAULT_FEEDS;
  return raw
    .split(",")
    .map((u) => u.trim())
    .filter(Boolean)
    .map((url) => {
      let name = "News";
      try {
        name = new URL(url).hostname.replace(/^www\./, "");
      } catch {
        /* keep default */
      }
      return { name, url };
    });
}

let lastGood: NewsItem[] | undefined;

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
});

/* eslint-disable @typescript-eslint/no-explicit-any */
function textOf(v: any): string {
  if (v == null) return "";
  if (typeof v === "string") return v;
  if (typeof v === "object" && "#text" in v) return String(v["#text"]);
  return String(v);
}

function stripHtml(s: string): string {
  return s
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&#8217;|&rsquo;/g, "'")
    .replace(/&quot;/g, '"')
    .trim();
}

function imageFrom(item: any): string | null {
  const enc = item?.enclosure?.["@_url"];
  if (enc && /^https?:/.test(enc)) return enc;
  const media = item?.["media:content"]?.["@_url"];
  if (media && /^https?:/.test(media)) return media;
  const thumb = item?.["media:thumbnail"]?.["@_url"];
  if (thumb && /^https?:/.test(thumb)) return thumb;
  return null;
}

function parseFeed(xml: string, sourceName: string): NewsItem[] {
  const doc = parser.parse(xml);
  const raw = doc?.rss?.channel?.item ?? doc?.feed?.entry ?? [];
  const items = Array.isArray(raw) ? raw : [raw];
  return items
    .map((it: any): NewsItem | null => {
      const title = stripHtml(textOf(it?.title));
      // Skip empties and ESPN's internal draft duplicates ("Copy of ...").
      if (!title || title === "[Removed]" || /^copy of /i.test(title))
        return null;
      const link =
        textOf(it?.link) || it?.link?.["@_href"] || textOf(it?.guid) || "#";
      const desc = stripHtml(textOf(it?.description ?? it?.summary));
      const pub = textOf(it?.pubDate ?? it?.published ?? it?.updated);
      const when = pub ? new Date(pub) : new Date();
      return {
        title,
        description: desc && desc !== "null" ? desc.slice(0, 200) : null,
        url: typeof link === "string" ? link : "#",
        imageUrl: imageFrom(it),
        source: sourceName,
        publishedAt: isNaN(when.getTime())
          ? new Date().toISOString()
          : when.toISOString(),
      };
    })
    .filter((x: NewsItem | null): x is NewsItem => x !== null);
}
/* eslint-enable @typescript-eslint/no-explicit-any */

async function fetchFeed(feed: Feed): Promise<NewsItem[]> {
  try {
    const res = await fetch(feed.url, {
      headers: { "User-Agent": "Mozilla/5.0 (GoalWire news reader)" },
      next: { revalidate: ttl() },
    });
    if (!res.ok) {
      console.error(`RSS ${feed.url} -> ${res.status}`);
      return [];
    }
    return parseFeed(await res.text(), feed.name);
  } catch (err) {
    console.error(`RSS ${feed.url} failed:`, err);
    return [];
  }
}

/** Fetch and merge US soccer headlines. Falls back to mock data on failure. */
export async function getRelatedNews(limit = 6): Promise<NewsItem[]> {
  const results = await Promise.all(feeds().map(fetchFeed));
  const merged = results.flat();

  // Dedupe by title.
  const seen = new Set<string>();
  const unique = merged.filter((n) => {
    const key = n.title.toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });

  if (!unique.length) return lastGood ?? MOCK_NEWS.slice(0, limit);

  // US-relevant first, then newest.
  unique.sort((a, b) => {
    const ua = US_TERMS.test(`${a.title} ${a.description ?? ""}`) ? 1 : 0;
    const ub = US_TERMS.test(`${b.title} ${b.description ?? ""}`) ? 1 : 0;
    if (ua !== ub) return ub - ua;
    return +new Date(b.publishedAt) - +new Date(a.publishedAt);
  });

  const items = unique.slice(0, limit);
  lastGood = items;
  return items;
}

// RSS needs no key, so we're never in "mock mode" unless every feed fails.
export const newsUsesMock = () => false;
