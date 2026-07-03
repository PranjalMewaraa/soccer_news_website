import Link from "next/link";
import type { Article } from "@prisma/client";
import CategoryBadge from "./CategoryBadge";
import { timeAgo } from "@/lib/format";

const FALLBACK =
  "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=800&q=60";

export default function ArticleCard({
  article,
  variant = "grid",
}: {
  article: Article;
  variant?: "grid" | "list";
}) {
  if (variant === "list") {
    return (
      <Link
        href={`/news/${article.slug}`}
        className="group flex gap-3 border-b border-border py-3 last:border-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.imageUrl || FALLBACK}
          alt=""
          className="h-16 w-24 shrink-0 rounded object-cover"
        />
        <div className="min-w-0">
          <CategoryBadge category={article.category} />
          <h4 className="mt-1 line-clamp-2 text-sm font-semibold leading-snug group-hover:text-brand">
            {article.title}
          </h4>
          <p className="mt-1 text-xs text-muted">{timeAgo(article.createdAt)}</p>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/news/${article.slug}`}
      className="group card overflow-hidden transition hover:shadow-lg"
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.imageUrl || FALLBACK}
          alt=""
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute left-2 top-2">
          <CategoryBadge category={article.category} />
        </div>
      </div>
      <div className="p-3">
        <h3 className="line-clamp-2 font-bold leading-snug group-hover:text-brand">
          {article.title}
        </h3>
        <p className="mt-1 line-clamp-2 text-sm text-muted">{article.excerpt}</p>
        <p className="mt-2 text-xs text-muted">{timeAgo(article.createdAt)}</p>
      </div>
    </Link>
  );
}
