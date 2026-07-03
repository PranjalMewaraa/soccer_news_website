import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import ArticleCard from "@/components/ArticleCard";
import CategoryBadge from "@/components/CategoryBadge";
import { getArticleBySlug, getRelatedArticles } from "@/lib/articles";
import { timeAgo } from "@/lib/format";
import { prisma } from "@/lib/prisma";

const FALLBACK =
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=70";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return { title: "Article not found — GoalWire" };
  return {
    title: `${article.title} — GoalWire`,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      images: article.imageUrl ? [article.imageUrl] : undefined,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article || !article.published) notFound();

  // Fire-and-forget view count bump.
  prisma.article
    .update({ where: { id: article.id }, data: { views: { increment: 1 } } })
    .catch(() => {});

  const related = await getRelatedArticles(article.category, article.id, 3);
  const paragraphs = article.content.split(/\n{2,}/).filter(Boolean);

  return (
    <>
      <SiteHeader />
      <main className="mx-auto w-full max-w-3xl flex-1 px-4 py-6">
        <nav className="mb-4 text-sm text-muted">
          <Link href="/" className="hover:text-brand">
            Home
          </Link>{" "}
          / <span className="text-foreground">{article.title}</span>
        </nav>

        <article>
          <div className="flex items-center gap-2">
            <CategoryBadge category={article.category} />
            <span className="text-xs text-muted">
              {timeAgo(article.createdAt)} · by {article.author}
            </span>
          </div>
          <h1 className="mt-3 text-3xl font-extrabold leading-tight sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-lg text-muted">{article.excerpt}</p>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.imageUrl || FALLBACK}
            alt=""
            className="mt-5 aspect-[16/9] w-full rounded-lg object-cover"
          />

          <div className="prose mt-6 max-w-none space-y-4 text-[17px] leading-relaxed">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </article>

        {related.length > 0 && (
          <section className="mt-12">
            <h2 className="mb-3 inline-block gold-underline pb-1 text-xl font-extrabold">
              Related
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              {related.map((a) => (
                <ArticleCard key={a.id} article={a} />
              ))}
            </div>
          </section>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
