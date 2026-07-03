import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { categoryLabel } from "@/lib/categories";
import { timeAgo } from "@/lib/format";
import RowActions from "./RowActions";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const [articles, total, published, featuredCount] = await Promise.all([
    prisma.article.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.article.count(),
    prisma.article.count({ where: { published: true } }),
    prisma.article.count({ where: { featured: true } }),
  ]);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <div>
          <h1 className="text-2xl font-extrabold">Articles</h1>
          <p className="text-sm text-muted">Manage your news content</p>
        </div>
        <Link
          href="/admin/articles/new"
          className="ml-auto rounded-md brand-gradient px-4 py-2 text-sm font-bold text-white"
        >
          + New article
        </Link>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-3">
        <Stat label="Total" value={total} />
        <Stat label="Published" value={published} />
        <Stat label="Featured" value={featuredCount} />
      </div>

      <div className="card overflow-hidden">
        {articles.length === 0 ? (
          <div className="p-10 text-center text-muted">
            <p className="font-semibold">No articles yet.</p>
            <p className="mt-1 text-sm">
              Create your first story to see it on the homepage.
            </p>
          </div>
        ) : (
          <table className="w-full text-sm">
            <thead className="border-b border-border bg-background text-left text-xs uppercase text-muted">
              <tr>
                <th className="px-4 py-2 font-semibold">Title</th>
                <th className="px-2 py-2 font-semibold">Category</th>
                <th className="px-2 py-2 font-semibold">Status</th>
                <th className="px-2 py-2 font-semibold">Date</th>
                <th className="px-4 py-2 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((a) => (
                <tr
                  key={a.id}
                  className="border-b border-border last:border-0 hover:bg-background"
                >
                  <td className="max-w-xs px-4 py-2.5">
                    <Link
                      href={`/news/${a.slug}`}
                      target="_blank"
                      className="line-clamp-1 font-semibold hover:text-brand"
                    >
                      {a.featured && <span className="text-gold">★ </span>}
                      {a.title}
                    </Link>
                  </td>
                  <td className="px-2 py-2.5 text-muted">
                    {categoryLabel(a.category)}
                  </td>
                  <td className="px-2 py-2.5">
                    <span
                      className={`rounded px-1.5 py-0.5 text-xs font-semibold ${
                        a.published
                          ? "bg-live/15 text-live"
                          : "bg-muted/15 text-muted"
                      }`}
                    >
                      {a.published ? "Published" : "Draft"}
                    </span>
                  </td>
                  <td className="px-2 py-2.5 text-muted">
                    {timeAgo(a.createdAt)}
                  </td>
                  <td className="px-4 py-2.5">
                    <RowActions id={a.id} featured={a.featured} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: number }) {
  return (
    <div className="card p-4">
      <p className="text-2xl font-extrabold text-brand">{value}</p>
      <p className="text-xs uppercase tracking-wide text-muted">{label}</p>
    </div>
  );
}
