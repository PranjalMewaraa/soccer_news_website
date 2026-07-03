"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { Category } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import { isAuthenticated } from "@/lib/auth";
import { uniqueSlug } from "@/lib/articles";
import { CATEGORY_META } from "@/lib/categories";

const VALID_CATEGORIES = new Set(Object.keys(CATEGORY_META));

async function requireAuth() {
  if (!(await isAuthenticated())) {
    throw new Error("Not authenticated");
  }
}

function parseForm(formData: FormData) {
  const title = String(formData.get("title") ?? "").trim();
  const excerpt = String(formData.get("excerpt") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();
  const imageUrl = String(formData.get("imageUrl") ?? "").trim();
  const author = String(formData.get("author") ?? "").trim() || "Editorial";
  const categoryRaw = String(formData.get("category") ?? "GENERAL");
  const category = (
    VALID_CATEGORIES.has(categoryRaw) ? categoryRaw : "GENERAL"
  ) as Category;
  const featured = formData.get("featured") === "on";
  const published = formData.get("published") === "on";

  return {
    title,
    excerpt,
    content,
    imageUrl: imageUrl || null,
    author,
    category,
    featured,
    published,
  };
}

export async function createArticleAction(formData: FormData) {
  await requireAuth();
  const data = parseForm(formData);
  if (!data.title || !data.excerpt || !data.content) {
    throw new Error("Title, excerpt and content are required.");
  }

  // Only one featured article at a time — unset others if this one is featured.
  if (data.featured) {
    await prisma.article.updateMany({
      where: { featured: true },
      data: { featured: false },
    });
  }

  const slug = await uniqueSlug(data.title);
  await prisma.article.create({ data: { ...data, slug } });

  revalidatePath("/");
  revalidatePath("/admin");
  redirect("/admin");
}

export async function updateArticleAction(id: string, formData: FormData) {
  await requireAuth();
  const data = parseForm(formData);
  if (!data.title || !data.excerpt || !data.content) {
    throw new Error("Title, excerpt and content are required.");
  }

  if (data.featured) {
    await prisma.article.updateMany({
      where: { featured: true, NOT: { id } },
      data: { featured: false },
    });
  }

  const slug = await uniqueSlug(data.title, id);
  await prisma.article.update({ where: { id }, data: { ...data, slug } });

  revalidatePath("/");
  revalidatePath("/admin");
  revalidatePath(`/news/${slug}`);
  redirect("/admin");
}

export async function deleteArticleAction(id: string) {
  await requireAuth();
  await prisma.article.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function toggleFeaturedAction(id: string, next: boolean) {
  await requireAuth();
  if (next) {
    await prisma.article.updateMany({
      where: { featured: true, NOT: { id } },
      data: { featured: false },
    });
  }
  await prisma.article.update({ where: { id }, data: { featured: next } });
  revalidatePath("/");
  revalidatePath("/admin");
}
