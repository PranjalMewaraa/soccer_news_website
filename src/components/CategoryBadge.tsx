import type { Category } from "@prisma/client";
import { categoryLabel } from "@/lib/categories";

export default function CategoryBadge({
  category,
  className = "",
}: {
  category: Category;
  className?: string;
}) {
  return (
    <span
      className={`inline-block rounded-sm bg-brand px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${className}`}
    >
      {categoryLabel(category)}
    </span>
  );
}
