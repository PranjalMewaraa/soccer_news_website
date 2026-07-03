"use client";

import Link from "next/link";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import type { Article } from "@prisma/client";
import { CATEGORY_OPTIONS } from "@/lib/categories";

function SubmitButton({ editing }: { editing: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-md brand-gradient px-5 py-2 font-bold text-white transition hover:opacity-95 disabled:opacity-60"
    >
      {pending
        ? "Saving…"
        : editing
          ? "Update article"
          : "Publish article"}
    </button>
  );
}

export default function ArticleForm({
  action,
  article,
}: {
  action: (formData: FormData) => void | Promise<void>;
  article?: Article;
}) {
  const editing = Boolean(article);
  const [imageUrl, setImageUrl] = useState(article?.imageUrl ?? "");

  const field =
    "w-full rounded-md border border-border bg-surface px-3 py-2 outline-none focus:border-brand focus:ring-2 focus:ring-brand/20";

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_300px]">
      {/* Main */}
      <div className="space-y-4">
        <div>
          <label className="mb-1 block text-sm font-semibold">Title *</label>
          <input
            name="title"
            required
            defaultValue={article?.title}
            placeholder="Portugal edge Croatia in stoppage-time thriller"
            className={field}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Excerpt *</label>
          <textarea
            name="excerpt"
            required
            rows={2}
            defaultValue={article?.excerpt}
            placeholder="A short summary shown on cards and previews."
            className={field}
          />
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold">Content *</label>
          <textarea
            name="content"
            required
            rows={14}
            defaultValue={article?.content}
            placeholder="Write the full story. Separate paragraphs with a blank line."
            className={`${field} font-mono text-sm leading-relaxed`}
          />
          <p className="mt-1 text-xs text-muted">
            Separate paragraphs with a blank line.
          </p>
        </div>
      </div>

      {/* Sidebar */}
      <aside className="space-y-4">
        <div className="card space-y-4 p-4">
          <div>
            <label className="mb-1 block text-sm font-semibold">Category</label>
            <select
              name="category"
              defaultValue={article?.category ?? "GENERAL"}
              className={field}
            >
              {CATEGORY_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold">Author</label>
            <input
              name="author"
              defaultValue={article?.author ?? ""}
              placeholder="Editorial"
              className={field}
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={article?.featured}
              className="h-4 w-4 accent-[var(--brand)]"
            />
            Featured (homepage hero)
          </label>

          <label className="flex items-center gap-2 text-sm font-semibold">
            <input
              type="checkbox"
              name="published"
              defaultChecked={article ? article.published : true}
              className="h-4 w-4 accent-[var(--brand)]"
            />
            Published
          </label>
        </div>

        <div className="card space-y-2 p-4">
          <label className="block text-sm font-semibold">Image URL</label>
          <input
            name="imageUrl"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
            placeholder="https://…"
            className={field}
          />
          {imageUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={imageUrl}
              alt="preview"
              className="aspect-[16/9] w-full rounded object-cover"
            />
          ) : (
            <div className="grid aspect-[16/9] w-full place-items-center rounded bg-background text-xs text-muted">
              Image preview
            </div>
          )}
        </div>

        <div className="flex items-center gap-2">
          <SubmitButton editing={editing} />
          <Link
            href="/admin"
            className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-muted hover:bg-background"
          >
            Cancel
          </Link>
        </div>
      </aside>
    </form>
  );
}
