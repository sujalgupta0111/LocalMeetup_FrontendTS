import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { FilterSidebar } from "./FilterSidebar";
import type { ProductCategory, ProductFilterState } from "@/types/shop";

interface MobileFilterSheetProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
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

export const MobileFilterSheet: React.FC<MobileFilterSheetProps> = ({
  open,
  onOpenChange,
  ...sidebarProps
}) => {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-80 overflow-y-auto bg-background p-4">
        <SheetHeader className="pb-3">
          <SheetTitle>Filter Products</SheetTitle>
        </SheetHeader>
        <FilterSidebar {...sidebarProps} />
      </SheetContent>
    </Sheet>
  );
};
