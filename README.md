# GoalWire ⚽

A BeSoccer-style soccer/football news site with a red-gold theme, an admin panel
for managing content, and live match data from a third-party football API.

Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**,
**Prisma + Postgres**, and **API-Football (RapidAPI)**.

## Features

- **Public site**
  - Home (`/`): featured hero, live "Stand out matches", latest news grid,
    transfer news, standings sidebar, and a "more news" list.
  - Article page (`/news/[slug]`): full story, related articles, view counter.
- **Admin panel** (`/admin`, password-protected)
  - Dashboard with stats + article table (featured toggle, edit, delete).
  - Create / edit articles: title, excerpt, body, category, author, image URL,
    featured & published flags, with live image preview.
- **Live football data** via API-Football — today's/live fixtures and league
  standings, cached server-side. Falls back to realistic **mock data** when no
  API key is configured, so the site works out of the box.
- **Auth**: single admin password + signed session cookie, enforced by
  `src/proxy.ts` (Next.js proxy/middleware).

## Getting started

### 1. Configure environment

Copy `.env.example` to `.env` and fill in the values:

```bash
cp .env.example .env
```

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string (local, Neon, Supabase, …). |
| `ADMIN_PASSWORD` | Password for the `/admin/login` page. |
| `SESSION_SECRET` | Long random string used to sign session cookies. |
| `FOOTBALL_API_PROVIDER` | `apisports` for the direct [api-football.com](https://www.api-football.com/) dashboard key (default), or `rapidapi` for the RapidAPI proxy. |
| `FOOTBALL_API_KEY` | Your API-Football key. Leave blank to run on mock data. |
| `RAPIDAPI_HOST` | Only used when provider is `rapidapi`. |
| `FOOTBALL_DEFAULT_LEAGUE` | League id for the standings sidebar (`39` = Premier League). |
| `FOOTBALL_DEFAULT_SEASON` | Season year for standings (free plan supports `2022`–`2024`; app falls back to an older season if one is blocked). |
| `FOOTBALL_MATCHES_TTL` | Seconds to cache match data (default `1800`). |
| `FOOTBALL_STANDINGS_TTL` | Seconds to cache standings (default `43200`). |
| `NEWS_FEEDS` | Optional comma-separated RSS feed URLs for "Related News" (defaults to ESPN + CBS Sports soccer). |
| `NEWS_TTL` | Seconds to cache news feeds (default `3600`). |

### 2. Set up the database

```bash
npm run db:push   # create tables from prisma/schema.prisma
npm run db:seed   # insert demo articles
```

### 3. Run

```bash
npm run dev       # http://localhost:3000
```

- Public site: <http://localhost:3000>
- Admin panel: <http://localhost:3000/admin> (log in with `ADMIN_PASSWORD`)

## Going live with real match data

1. Create a free account at [api-football.com](https://www.api-football.com/) and
   copy your key from the dashboard.
2. In `.env`, set `FOOTBALL_API_PROVIDER="apisports"` and `FOOTBALL_API_KEY="<your key>"`.
3. Restart the dev server. The yellow "demo data" banner disappears and fixtures
   / standings come from the live API. Data endpoints:
   - `GET /api/football/matches`
   - `GET /api/football/standings`

## Related News (RSS)

The homepage "Related News" section aggregates live US soccer/football headlines
from public **RSS feeds** (ESPN + CBS Sports by default) and links out to the
original sources. RSS needs **no API key, has no quota, and works in production**.

- Stories mentioning US teams/players (USMNT, USWNT, MLS, NWSL, Inter Miami, …)
  are boosted to the top; the rest are ordered newest-first.
- Feeds are parsed with `fast-xml-parser`, deduped by title, and cached for
  `NEWS_TTL` seconds. On failure the section serves the last good result, then
  mock data.
- Point `NEWS_FEEDS` at any other RSS feeds to change sources — see
  `src/lib/news.ts`.

## Caching & API quota

The free API-Football plan allows **100 requests/day**, so live data is cached
aggressively via Next.js's fetch Data Cache:

- **Matches** are refetched at most every `FOOTBALL_MATCHES_TTL` (default 30 min → ~48/day).
- **Standings** every `FOOTBALL_STANDINGS_TTL` (default 12 h → ~2/day).
- Repeated page loads are served entirely from cache — they do **not** hit the API.
- If a request fails or the daily quota is exhausted, the app serves the **last
  successful result** (kept in memory), falling back to mock data only if nothing
  has been fetched yet.

Lower the TTLs for fresher data at the cost of more requests; raise them if you
approach your quota.

## Project layout

```
prisma/
  schema.prisma        # Article model + Category enum
  seed.ts              # demo content
src/
  proxy.ts             # auth guard for /admin
  lib/
    prisma.ts          # Prisma client singleton
    auth.ts            # password check + signed session cookies (jose)
    football.ts        # API-Football client + mock fallback
    articles.ts        # article queries + slug helpers
    categories.ts      # category labels
  components/          # header, footer, cards, hero, match list, standings
  app/
    page.tsx           # homepage
    news/[slug]/       # article detail
    admin/             # login, dashboard, article form, server actions
    api/football/      # public JSON endpoints for match data
```

## Notes

- **Prisma is pinned to v6.** v7 requires the new driver-adapter setup; v6 keeps
  the classic `env("DATABASE_URL")` flow used here.
- Article/team images use plain `<img>` tags so admins can paste any external
  URL without configuring `next/image` remote domains.
