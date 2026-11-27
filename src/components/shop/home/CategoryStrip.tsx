import React from "react";
import type { ProductCategory } from "@/types/shop";

interface CategoryStripProps {
  categories: ProductCategory[];
  onSelectCategory: (slug: string) => void;
}

export const CategoryStrip: React.FC<CategoryStripProps> = ({
  categories,
  onSelectCategory,
}) => {
  if (categories.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            Shop by Category
          </h2>
          <p className="text-xs text-muted-foreground">
            Explore curated collections across every department
          </p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {categories.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => onSelectCategory(cat.slug)}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-3 text-left shadow-sm transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
          >
            <div className="aspect-square w-full overflow-hidden rounded-xl bg-muted mb-2.5">
              <img
                src={cat.imageUrl}
                alt={cat.name}
                loading="lazy"
                className="size-full object-cover transition-transform duration-300 group-hover:scale-110"
              />
            </div>
            <h3 className="text-sm font-bold text-foreground truncate group-hover:text-primary">
              {cat.name}
            </h3>
            <p className="text-[11px] text-muted-foreground">
              {cat.productCount} {cat.productCount === 1 ? "item" : "items"}
            </p>
          </button>
        ))}
      </div>
    </section>
  );
};
