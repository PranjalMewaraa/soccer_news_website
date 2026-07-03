import Link from "next/link";
import type { Article } from "@prisma/client";
import CategoryBadge from "./CategoryBadge";
import { timeAgo } from "@/lib/format";

const FALLBACK =
  "https://images.unsplash.com/photo-1522778119026-d647f0596c20?auto=format&fit=crop&w=1200&q=70";

export default function FeaturedHero({ article }: { article: Article }) {
  return (
    <Link
      href={`/news/${article.slug}`}
      className="group relative block overflow-hidden rounded-lg"
    >
      <div className="relative aspect-[16/9] w-full sm:aspect-[2/1]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={article.imageUrl || FALLBACK}
          alt=""
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
      </div>
      <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6">
        <div className="flex items-center gap-2">
          <CategoryBadge category={article.category} />
          <span className="text-xs font-medium text-white/80">
            {timeAgo(article.createdAt)}
          </span>
        </div>
        <h2 className="mt-2 max-w-3xl text-2xl font-extrabold leading-tight text-white drop-shadow sm:text-3xl">
          {article.title}
        </h2>
        <p className="mt-2 hidden max-w-2xl text-sm text-white/85 sm:line-clamp-2">
          {article.excerpt}
        </p>
      </div>
    </Link>
  );
}
