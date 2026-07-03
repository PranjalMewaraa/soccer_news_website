"use client";

import Link from "next/link";
import { useTransition } from "react";
import {
  deleteArticleAction,
  toggleFeaturedAction,
} from "../article-actions";

export default function RowActions({
  id,
  featured,
}: {
  id: string;
  featured: boolean;
}) {
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center justify-end gap-1">
      <button
        title={featured ? "Unfeature" : "Set as featured"}
        disabled={pending}
        onClick={() =>
          startTransition(() => toggleFeaturedAction(id, !featured))
        }
        className={`rounded px-2 py-1 text-xs font-semibold transition disabled:opacity-50 ${
          featured
            ? "bg-gold text-brand-dark"
            : "bg-background text-muted hover:bg-border"
        }`}
      >
        ★
      </button>
      <Link
        href={`/admin/articles/${id}/edit`}
        className="rounded bg-background px-2 py-1 text-xs font-semibold text-foreground hover:bg-border"
      >
        Edit
      </Link>
      <button
        disabled={pending}
        onClick={() => {
          if (!confirm("Delete this article? This cannot be undone.")) return;
          startTransition(() => deleteArticleAction(id));
        }}
        className="rounded bg-brand/10 px-2 py-1 text-xs font-semibold text-brand hover:bg-brand/20 disabled:opacity-50"
      >
        Delete
      </button>
    </div>
  );
}
