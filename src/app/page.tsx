import Link from "next/link";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import FeaturedHero from "@/components/FeaturedHero";
import ArticleCard from "@/components/ArticleCard";
import MatchList from "@/components/MatchList";
import StandingsTable from "@/components/StandingsTable";
import RelatedNews from "@/components/RelatedNews";
import {
  getFeaturedArticle,
  getLatestArticles,
  getArticlesByCategory,
} from "@/lib/articles";
import { getMatches, getStandings, footballUsesMock } from "@/lib/football";
import { getRelatedNews } from "@/lib/news";
import { formatDayHeading } from "@/lib/site";

// Revalidate the homepage every 5 min. Live match data is bounded separately by
// the football fetch cache (see src/lib/football.ts), so this won't burn quota.
export const revalidate = 300;

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-3 inline-block gold-underline pb-1 text-xl font-extrabold">
      {children}
    </h2>
  );
}

export default async function HomePage() {
  const [featured, latest, transfers, matches, standings, relatedNews] =
    await Promise.all([
      getFeaturedArticle(),
      getLatestArticles(9),
      getArticlesByCategory("TRANSFERS", 4),
      getMatches(),
      getStandings(),
      getRelatedNews(5),
    ]);

  // If nothing is featured, fall back to the newest article.
  const hero = featured ?? latest[0] ?? null;
  const grid = latest.filter((a) => a.id !== hero?.id).slice(0, 8);
  const empty = !hero && latest.length === 0;

  return (
    <>
      <SiteHeader />

      {footballUsesMock() && (
        <div className="bg-gold-light/40 text-center text-xs text-brand-dark">
          <div className="mx-auto max-w-6xl px-4 py-1.5">
            Showing demo match data — add your{" "}
            <code className="font-mono font-bold">RAPIDAPI_KEY</code> to go live.
          </div>
        </div>
      )}

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6">
        {empty ? (
          <EmptyState />
        ) : (
          <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
            {/* Main column */}
            <div className="min-w-0">
              {hero && (
                <section className="mb-6" id="news">
                  <FeaturedHero article={hero} />
                </section>
              )}

              <section className="mb-6" id="matches">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <SectionTitle>Stand out matches</SectionTitle>
                  <span className="text-sm font-semibold text-muted">
                    {formatDayHeading(new Date())}
                  </span>
                </div>
                <MatchList matches={matches} />
              </section>

              <section className="mb-6">
                <SectionTitle>Latest news</SectionTitle>
                {grid.length ? (
                  <div className="grid grid-cols-2 gap-4 lg:grid-cols-3">
                    {grid.map((a) => (
                      <ArticleCard key={a.id} article={a} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted">No more articles yet.</p>
                )}
              </section>

              <section className="mb-6" id="transfers">
                <SectionTitle>Transfer news</SectionTitle>
                {transfers.length ? (
                  <div className="grid grid-cols-2 gap-4">
                    {transfers.map((a) => (
                      <ArticleCard key={a.id} article={a} />
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted">
                    No transfer stories yet. Add one from the{" "}
                    <Link href="/admin" className="font-semibold text-brand">
                      admin panel
                    </Link>
                    .
                  </p>
                )}
              </section>

              <section id="related-news">
                <div className="mb-3 flex items-baseline justify-between gap-2">
                  <h2 className="inline-block gold-underline pb-1 text-xl font-extrabold">
                    Related News
                  </h2>
                  <span className="text-xs text-muted">
                    US soccer · live headlines
                  </span>
                </div>
                <RelatedNews items={relatedNews} />
              </section>
            </div>

            {/* Sidebar */}
            <aside
              className="space-y-6 lg:sticky lg:top-20 lg:self-start"
              id="standings"
            >
              <div>
                <SectionTitle>Standings</SectionTitle>
                <StandingsTable standings={standings} />
              </div>

              <div>
                <SectionTitle>More news</SectionTitle>
                <div className="card px-3">
                  {latest.slice(0, 6).map((a) => (
                    <ArticleCard key={a.id} article={a} variant="list" />
                  ))}
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      <SiteFooter />
    </>
  );
}

function EmptyState() {
  return (
    <div className="card mx-auto max-w-lg p-8 text-center">
      <h2 className="text-xl font-bold">No articles yet</h2>
      <p className="mt-2 text-sm text-muted">
        Head to the admin panel to publish your first story. Live match data and
        standings are already wired up.
      </p>
      <Link
        href="/admin"
        className="mt-4 inline-block rounded-md brand-gradient px-4 py-2 text-sm font-bold text-white"
      >
        Open admin panel
      </Link>
    </div>
  );
}
