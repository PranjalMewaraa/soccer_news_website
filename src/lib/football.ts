import type {
  Match,
  MatchStatus,
  Standings,
  StandingRow,
} from "./football-types";
import { MOCK_MATCHES, MOCK_STANDINGS } from "./football-mock";
import { formatKickoff, todayInSiteTz, SITE_TIMEZONE } from "./site";

/*
 * Caching strategy — the free API-Football plan allows only 100 requests/day.
 * We lean on Next's fetch Data Cache (via `next.revalidate`) so a cached
 * response is served without a network call until its TTL expires. With the
 * defaults below the worst-case daily usage is roughly:
 *   matches   : 86400 / 1800  = 48 calls
 *   standings : 86400 / 43200 =  2 calls
 * ...comfortably under 100, with headroom for the occasional live fallback.
 * Tune with FOOTBALL_MATCHES_TTL / FOOTBALL_STANDINGS_TTL (seconds).
 */
function matchesTtl(): number {
  return Number(process.env.FOOTBALL_MATCHES_TTL) || 1800; // 30 min
}
function standingsTtl(): number {
  return Number(process.env.FOOTBALL_STANDINGS_TTL) || 43200; // 12 h
}

// Last successful results, kept in memory so a transient error or a quota hit
// serves the most recent real data instead of falling back to mock.
const lastGood: { matches?: Match[]; standings?: Standings } = {};

// Two ways to reach API-Football:
//  - "apisports": the direct dashboard (api-football.com) — base v3.football.api-sports.io,
//    auth via `x-apisports-key`. This is the default.
//  - "rapidapi": the RapidAPI marketplace proxy — auth via `x-rapidapi-key`/`x-rapidapi-host`.
function getProvider(): "apisports" | "rapidapi" {
  const p = (process.env.FOOTBALL_API_PROVIDER || "apisports").toLowerCase();
  return p === "rapidapi" ? "rapidapi" : "apisports";
}

function getKey(): string | undefined {
  return process.env.FOOTBALL_API_KEY || process.env.RAPIDAPI_KEY;
}

function hasKey(): boolean {
  return Boolean(getKey());
}

async function apiFootball<T>(
  path: string,
  revalidate: number
): Promise<T | null> {
  const key = getKey();
  if (!key) return null;

  const provider = getProvider();
  const base =
    provider === "rapidapi"
      ? "https://api-football-v1.p.rapidapi.com/v3"
      : "https://v3.football.api-sports.io";
  const headers: Record<string, string> =
    provider === "rapidapi"
      ? {
          "x-rapidapi-key": key,
          "x-rapidapi-host":
            process.env.RAPIDAPI_HOST || "api-football-v1.p.rapidapi.com",
        }
      : { "x-apisports-key": key };

  try {
    const res = await fetch(`${base}${path}`, {
      headers,
      next: { revalidate },
    });
    if (!res.ok) {
      console.error(`API-Football ${path} -> ${res.status}`);
      return null;
    }
    const json = (await res.json()) as T & { errors?: unknown };
    // API-Football returns 200 with an `errors` object on quota/param problems.
    const errs = (json as { errors?: unknown }).errors;
    if (errs && ((Array.isArray(errs) && errs.length) ||
        (typeof errs === "object" && Object.keys(errs as object).length))) {
      console.error(`API-Football ${path} errors:`, errs);
      return null;
    }
    return json;
  } catch (err) {
    console.error("API-Football request failed:", err);
    return null;
  }
}

/* ----------------------------- normalizers ----------------------------- */

function mapStatus(short: string): { status: MatchStatus; label: string } {
  const live = ["1H", "2H", "HT", "ET", "BT", "P", "LIVE", "INT"];
  const finished = ["FT", "AET", "PEN"];
  if (live.includes(short)) return { status: "LIVE", label: short };
  if (finished.includes(short)) return { status: "FINISHED", label: "FT" };
  return { status: "SCHEDULED", label: short };
}

/* eslint-disable @typescript-eslint/no-explicit-any */
function normalizeFixture(item: any): Match {
  const short: string = item?.fixture?.status?.short ?? "NS";
  const elapsed: number | null = item?.fixture?.status?.elapsed ?? null;
  const { status, label } = mapStatus(short);
  const kickoff: string = item?.fixture?.date ?? new Date(0).toISOString();

  let statusLabel = label;
  if (status === "LIVE" && elapsed != null) statusLabel = `${elapsed}'`;
  else if (status === "SCHEDULED") statusLabel = formatKickoff(kickoff);

  return {
    id: item?.fixture?.id ?? Math.random(),
    league: item?.league?.name ?? "Football",
    leagueLogo: item?.league?.logo ?? null,
    kickoff,
    status,
    statusLabel,
    home: {
      name: item?.teams?.home?.name ?? "Home",
      logo: item?.teams?.home?.logo ?? null,
    },
    away: {
      name: item?.teams?.away?.name ?? "Away",
      logo: item?.teams?.away?.logo ?? null,
    },
    homeGoals: item?.goals?.home ?? null,
    awayGoals: item?.goals?.away ?? null,
  };
}
/* eslint-enable @typescript-eslint/no-explicit-any */

/* ------------------------------- queries ------------------------------- */

/** Today's / live standout matches. Falls back to mock data without a key. */
export async function getMatches(): Promise<Match[]> {
  if (!hasKey()) return MOCK_MATCHES;

  const ttl = matchesTtl();
  const today = todayInSiteTz();
  const data = await apiFootball<{ response: unknown[] }>(
    `/fixtures?date=${today}&timezone=${encodeURIComponent(SITE_TIMEZONE)}`,
    ttl
  );

  let matches: Match[] | null = null;
  if (data?.response?.length) {
    // Prioritise live matches, then upcoming, cap the list.
    const order = { LIVE: 0, SCHEDULED: 1, FINISHED: 2 } as const;
    matches = data.response
      .map(normalizeFixture)
      .sort((a, b) => order[a.status] - order[b.status])
      .slice(0, 12);
  } else if (data && !data.response?.length) {
    // API responded fine but there are no fixtures today — try live once.
    const live = await apiFootball<{ response: unknown[] }>(
      `/fixtures?live=all`,
      ttl
    );
    if (live?.response?.length) {
      matches = live.response.map(normalizeFixture).slice(0, 12);
    }
  }

  if (matches) {
    lastGood.matches = matches;
    return matches;
  }
  // Request failed / quota hit → serve last real data, else mock.
  return lastGood.matches ?? MOCK_MATCHES;
}

async function fetchStandings(
  league: string,
  season: number
): Promise<Standings | null> {
  const data = await apiFootball<{ response: unknown[] }>(
    `/standings?league=${league}&season=${season}`,
    standingsTtl()
  );
  /* eslint-disable @typescript-eslint/no-explicit-any */
  const leagueData: any = (data?.response as any[])?.[0]?.league;
  const table: any[] = leagueData?.standings?.[0] ?? [];
  if (!table.length) return null;

  const rows: StandingRow[] = table.map((r: any) => ({
    rank: r?.rank ?? 0,
    team: r?.team?.name ?? "—",
    logo: r?.team?.logo ?? null,
    played: r?.all?.played ?? 0,
    goalsDiff: r?.goalsDiff ?? 0,
    points: r?.points ?? 0,
  }));
  /* eslint-enable @typescript-eslint/no-explicit-any */

  return {
    league: leagueData?.name ?? "Standings",
    leagueLogo: leagueData?.logo ?? null,
    season,
    rows: rows.slice(0, 10),
  };
}

/** League table for the most current available season, newest first. */
export async function getStandings(): Promise<Standings> {
  const league = process.env.FOOTBALL_DEFAULT_LEAGUE || "39";
  const configured = Number(process.env.FOOTBALL_DEFAULT_SEASON) || 2024;
  if (!hasKey()) return MOCK_STANDINGS;

  // Try the configured season first, then step back. This lands on the newest
  // season the plan can access (free tier tops out at 2024) and auto-uses a
  // newer one once you upgrade and bump FOOTBALL_DEFAULT_SEASON.
  const candidates = [configured, configured - 1, configured - 2].filter(
    (s, i, arr) => arr.indexOf(s) === i
  );

  let standings: Standings | null = null;
  for (const season of candidates) {
    standings = await fetchStandings(String(league), season);
    if (standings) break;
  }
  if (!standings) return lastGood.standings ?? MOCK_STANDINGS;

  lastGood.standings = standings;
  return standings;
}

export const footballUsesMock = () => !hasKey();
