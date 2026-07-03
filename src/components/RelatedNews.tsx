import type { NewsItem } from "@/lib/news-types";
import { timeAgo } from "@/lib/format";

const FALLBACK =
  "https://images.unsplash.com/photo-1517927033932-b3d18e61fb3a?auto=format&fit=crop&w=800&q=60";

export default function RelatedNews({ items }: { items: NewsItem[] }) {
  if (!items.length) {
    return <p className="text-sm text-muted">No related news right now.</p>;
  }

  const [lead, ...rest] = items;

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {/* Lead story */}
      <a
        href={lead.url}
        target="_blank"
        rel="noopener noreferrer"
        className="group card overflow-hidden sm:row-span-2"
      >
        <div className="relative aspect-[16/9] overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lead.imageUrl || FALLBACK}
            alt=""
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />
          <span className="absolute left-2 top-2 rounded-sm bg-gold px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-dark">
            {lead.source}
          </span>
        </div>
        <div className="p-3">
          <h3 className="line-clamp-2 font-bold leading-snug group-hover:text-brand">
            {lead.title}
          </h3>
          {lead.description && (
            <p className="mt-1 line-clamp-2 text-sm text-muted">
              {lead.description}
            </p>
          )}
          <p className="mt-2 text-xs text-muted">
            {timeAgo(lead.publishedAt)} · via {lead.source} ↗
          </p>
        </div>
      </a>

      {/* Secondary list */}
      <div className="card divide-y divide-border">
        {rest.map((n) => (
          <a
            key={n.url}
            href={n.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex gap-3 p-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={n.imageUrl || FALLBACK}
              alt=""
              className="h-14 w-20 shrink-0 rounded object-cover"
            />
            <div className="min-w-0">
              <h4 className="line-clamp-2 text-sm font-semibold leading-snug group-hover:text-brand">
                {n.title}
              </h4>
              <p className="mt-1 text-xs text-muted">
                {timeAgo(n.publishedAt)} · {n.source} ↗
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
