import React from "react";
import { ShopHeader } from "./ShopHeader";
import type { ProductCategory, ShopViewMode } from "@/types/shop";

interface ShopLayoutProps {
  activeView: ShopViewMode;
  categories: ProductCategory[];
  selectedCategorySlug?: string;
  onNavigate: (view: ShopViewMode) => void;
  onSelectCategory: (slug: string | null) => void;
  onOpenCartDrawer: () => void;
  onSearchSubmit: (query: string) => void;
  children: React.ReactNode;
}

export const ShopLayout: React.FC<ShopLayoutProps> = ({
  activeView,
  categories,
  selectedCategorySlug,
  onNavigate,
  onSelectCategory,
  onOpenCartDrawer,
  onSearchSubmit,
  children,
}) => {
  return (
    <div className="flex min-h-full w-full flex-col bg-background text-foreground">
      <ShopHeader
        activeView={activeView}
        categories={categories}
        selectedCategorySlug={selectedCategorySlug}
        onNavigate={onNavigate}
        onSelectCategory={onSelectCategory}
        onOpenCartDrawer={onOpenCartDrawer}
        onSearchSubmit={onSearchSubmit}
      />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6">
        {children}
      </main>
    </div>
  );
};
