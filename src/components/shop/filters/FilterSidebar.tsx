import React from "react";
import { RotateCcw, Star } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/utils/shop/pricing";
import {
  DEFAULT_MIN_PRICE,
  DEFAULT_MAX_PRICE,
} from "@/store/shop/filterSlice";
import type { ProductCategory, ProductFilterState } from "@/types/shop";

interface FilterSidebarProps {
  filters: ProductFilterState;
  categories: ProductCategory[];
  brands: string[];
  activeFilterCount: number;
  onToggleCategory: (slug: string) => void;
  onToggleBrand: (brand: string) => void;
  onChangePriceRange: (range: [number, number]) => void;
  onResetPriceRange: () => void;
  onChangeMinRating: (rating: number) => void;
  onChangeMinDiscount: (discount: number) => void;
  onToggleInStockOnly: (checked: boolean) => void;
  onClearAll: () => void;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  categories,
  brands,
  activeFilterCount,
  onToggleCategory,
  onToggleBrand,
  onChangePriceRange,
  onResetPriceRange,
  onChangeMinRating,
  onChangeMinDiscount,
  onToggleInStockOnly,
  onClearAll,
}) => {
  const isPriceModified =
    filters.minPrice > DEFAULT_MIN_PRICE ||
    filters.maxPrice < DEFAULT_MAX_PRICE;

  return (
    <aside className="space-y-6 rounded-2xl border border-border bg-card p-4 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-bold text-foreground">Filters</h2>
          {activeFilterCount > 0 && (
            <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-bold text-primary">
              {activeFilterCount}
            </span>
          )}
        </div>
        {activeFilterCount > 0 && (
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={onClearAll}
            className="gap-1 text-xs text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="size-3" />
            Clear All
          </Button>
        )}
      </div>

      {/* Price Range Dual-Thumb Slider */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            Price Range
          </span>
          {isPriceModified && (
            <button
              type="button"
              onClick={onResetPriceRange}
              className="text-[11px] font-semibold text-primary hover:underline"
            >
              Reset
            </button>
          )}
        </div>

        <Slider
          min={DEFAULT_MIN_PRICE}
          max={DEFAULT_MAX_PRICE}
          step={500}
          value={[filters.minPrice, filters.maxPrice]}
          onValueChange={(val) => {
            if (Array.isArray(val) && val.length === 2) {
              onChangePriceRange([val[0], val[1]]);
            }
          }}
          aria-label="Price range"
        />

        <div className="flex items-center justify-between text-xs font-semibold text-foreground">
          <span className="rounded-lg border border-border bg-muted/40 px-2.5 py-1">
            {formatPrice(filters.minPrice)}
          </span>
          <span className="text-muted-foreground">to</span>
          <span className="rounded-lg border border-border bg-muted/40 px-2.5 py-1">
            {formatPrice(filters.maxPrice)}
          </span>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-2.5 border-t border-border/50 pt-4">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
          Categories
        </span>
        <div className="space-y-2">
          {categories.map((cat) => {
            const checked = filters.categories.includes(cat.slug);
            return (
              <label
                key={cat.id}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground hover:text-primary"
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => onToggleCategory(cat.slug)}
                />
                <span className="flex-1 truncate text-xs font-medium">
                  {cat.name}
                </span>
                <span className="text-[11px] text-muted-foreground">
                  {cat.productCount}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Brands */}
      <div className="space-y-2.5 border-t border-border/50 pt-4">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
          Brands
        </span>
        <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
          {brands.map((brand) => {
            const checked = filters.brands.includes(brand);
            return (
              <label
                key={brand}
                className="flex cursor-pointer items-center gap-2.5 text-sm text-foreground hover:text-primary"
              >
                <Checkbox
                  checked={checked}
                  onCheckedChange={() => onToggleBrand(brand)}
                />
                <span className="truncate text-xs font-medium">{brand}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Customer Rating */}
      <div className="space-y-2 border-t border-border/50 pt-4">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
          Customer Rating
        </span>
        <div className="space-y-1.5">
          {[4.5, 4, 3].map((rating) => {
            const active = filters.minRating === rating;
            return (
              <button
                key={rating}
                type="button"
                onClick={() => onChangeMinRating(active ? 0 : rating)}
                className={`flex w-full items-center gap-2 rounded-xl px-2.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary/15 text-primary font-bold"
                    : "text-foreground hover:bg-muted/60"
                }`}
              >
                <Star className="size-3.5 fill-amber-400 text-amber-400" />
                <span>{rating}+ Stars & above</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Discount */}
      <div className="space-y-2 border-t border-border/50 pt-4">
        <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
          Discount
        </span>
        <div className="flex flex-wrap gap-1.5">
          {[10, 20, 30].map((disc) => {
            const active = filters.minDiscount === disc;
            return (
              <button
                key={disc}
                type="button"
                onClick={() => onChangeMinDiscount(active ? 0 : disc)}
                className={`rounded-full border px-2.5 py-1 text-xs font-semibold transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-muted/40 text-foreground hover:bg-muted"
                }`}
              >
                {disc}%+ off
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-border/50 pt-4">
        <label className="flex cursor-pointer items-center gap-2.5 text-xs font-semibold text-foreground">
          <Checkbox
            checked={filters.inStockOnly}
            onCheckedChange={(checked) => onToggleInStockOnly(Boolean(checked))}
          />
          <span>Exclude Out of Stock</span>
        </label>
      </div>
    </aside>
  );
};
