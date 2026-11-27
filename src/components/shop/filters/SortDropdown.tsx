import React from "react";
import { ArrowUpDown } from "lucide-react";
import type { ProductSortOption } from "@/types/shop";

interface SortDropdownProps {
  value: ProductSortOption;
  onChange: (value: ProductSortOption) => void;
}

const SORT_OPTIONS: Array<{ value: ProductSortOption; label: string }> = [
  { value: "relevance", label: "Relevance" },
  { value: "popular", label: "Most Popular" },
  { value: "rating_desc", label: "Highest Rated" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "newest", label: "Newest First" },
  { value: "discount_desc", label: "Biggest Discount" },
];

export const SortDropdown: React.FC<SortDropdownProps> = ({
  value,
  onChange,
}) => {
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="size-3.5 text-muted-foreground hidden sm:block" />
      <select
        aria-label="Sort products"
        value={value}
        onChange={(e) => onChange(e.target.value as ProductSortOption)}
        className="h-9 rounded-xl border border-input-border bg-card px-3 text-xs font-semibold text-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.value} value={opt.value}>
            Sort: {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};
