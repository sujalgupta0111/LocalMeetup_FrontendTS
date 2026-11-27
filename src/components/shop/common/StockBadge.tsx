import React from "react";
import { Badge } from "@/components/ui/badge";
import type { ProductAvailability } from "@/types/shop";

interface StockBadgeProps {
  availability: ProductAvailability;
  stockCount?: number;
}

export const StockBadge: React.FC<StockBadgeProps> = ({
  availability,
  stockCount,
}) => {
  if (availability === "out_of_stock") {
    return (
      <Badge variant="destructive" className="text-[11px] font-semibold">
        Out of Stock
      </Badge>
    );
  }

  if (availability === "low_stock") {
    return (
      <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 text-[11px] font-semibold">
        Only {stockCount ?? "a few"} left
      </Badge>
    );
  }

  return (
    <Badge className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-500/30 text-[11px] font-semibold">
      In Stock
    </Badge>
  );
};
