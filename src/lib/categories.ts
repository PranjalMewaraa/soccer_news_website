import type { Category } from "@prisma/client";

type CategoryMeta = { label: string; short: string };

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  WORLD_CUP: { label: "World Cup", short: "WC" },
  PREMIER_LEAGUE: { label: "Premier League", short: "PL" },
  LALIGA: { label: "LaLiga", short: "LL" },
  SERIE_A: { label: "Serie A", short: "SA" },
  BUNDESLIGA: { label: "Bundesliga", short: "BL" },
  CHAMPIONS_LEAGUE: { label: "Champions League", short: "UCL" },
  TRANSFERS: { label: "Transfers", short: "TR" },
  GENERAL: { label: "General", short: "GEN" },
};

export const CATEGORY_OPTIONS = Object.entries(CATEGORY_META).map(
  ([value, meta]) => ({ value: value as Category, label: meta.label })
);

export function categoryLabel(category: Category): string {
  return CATEGORY_META[category]?.label ?? category;
}
