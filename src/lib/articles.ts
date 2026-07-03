import type { Category } from "@prisma/client";
import { prisma } from "./prisma";

export function slugify(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 80);
}

/** Ensure a slug is unique, appending -2, -3, ... when needed. */
export async function uniqueSlug(
  title: string,
  ignoreId?: string
): Promise<string> {
  const base = slugify(title) || "article";
  let slug = base;
  let n = 2;
  while (true) {
    const existing = await prisma.article.findUnique({ where: { slug } });
    if (!existing || existing.id === ignoreId) return slug;
    slug = `${base}-${n++}`;
  }
}

export function getFeaturedArticle() {
  return prisma.article.findFirst({
    where: { published: true, featured: true },
    orderBy: { createdAt: "desc" },
  });
}

export function getLatestArticles(take = 8, skip = 0) {
  return prisma.article.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take,
    skip,
  });
}

export function getArticlesByCategory(category: Category, take = 4) {
  return prisma.article.findMany({
    where: { published: true, category },
    orderBy: { createdAt: "desc" },
    take,
  });
}

export function getArticleBySlug(slug: string) {
  return prisma.article.findUnique({ where: { slug } });
}

export function getRelatedArticles(
  category: Category,
  excludeId: string,
  take = 4
) {
  return prisma.article.findMany({
    where: { published: true, category, NOT: { id: excludeId } },
    orderBy: { createdAt: "desc" },
    take,
  });
}
