import React from "react";
import { useSelector } from "react-redux";
import {
  ShoppingBag,
  ShoppingCart,
  Heart,
  Package,
  User,
  Grid,
} from "lucide-react";
import type { RootState } from "@/store/store";
import { useCartCount, useWishlist } from "@/hooks/shop";
import { Button } from "@/components/ui/button";
import { SearchBar } from "../search/SearchBar";
import type { ProductCategory, ShopViewMode } from "@/types/shop";
import { cn } from "@/lib/utils";

interface ShopHeaderProps {
  activeView: ShopViewMode;
  categories: ProductCategory[];
  selectedCategorySlug?: string;
  onNavigate: (view: ShopViewMode) => void;
  onSelectCategory: (slug: string | null) => void;
  onOpenCartDrawer: () => void;
  onSearchSubmit: (query: string) => void;
}

export const ShopHeader: React.FC<ShopHeaderProps> = ({
  activeView,
  categories,
  selectedCategorySlug,
  onNavigate,
  onSelectCategory,
  onOpenCartDrawer,
  onSearchSubmit,
}) => {
  const cartCount = useCartCount();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  return (
    <header className="sticky top-0 z-30 w-full border-b border-border bg-card/90 backdrop-blur-xl">
      {/* Primary Top Row */}
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => {
            onSelectCategory(null);
            onNavigate("home");
          }}
          className="flex items-center gap-2 text-left focus:outline-none group"
        >
          <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm transition-transform group-hover:scale-105">
            <ShoppingBag className="size-5" />
          </div>
          <div className="hidden sm:block">
            <span className="text-base font-extrabold tracking-tight text-foreground">
              Vartalap<span className="text-primary">Shop</span>
            </span>
            <p className="text-[10px] font-medium text-muted-foreground leading-none">
              Curated Storefront
            </p>
          </div>
        </button>

        {/* Search Bar */}
        <div className="order-3 w-full md:order-2 md:max-w-md lg:max-w-lg flex-1">
          <SearchBar onSearchSubmit={onSearchSubmit} />
        </div>

        {/* Right Actions */}
        <div className="order-2 flex items-center gap-1.5 md:order-3">
          <Button
            type="button"
            variant={activeView === "catalog" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onNavigate("catalog")}
            className="hidden lg:inline-flex gap-1.5 rounded-xl"
          >
            <Grid className="size-4" />
            All Products
          </Button>

          <Button
            type="button"
            variant={activeView === "orders" ? "secondary" : "ghost"}
            size="sm"
            onClick={() => onNavigate("orders")}
            className="gap-1.5 rounded-xl"
            title="My Orders"
          >
            <Package className="size-4" />
            <span className="hidden sm:inline">Orders</span>
          </Button>

          {/* Wishlist Button */}
          <Button
            type="button"
            variant={activeView === "wishlist" ? "secondary" : "ghost"}
            size="icon"
            onClick={() => onNavigate("wishlist")}
            aria-label="Wishlist"
            title="Wishlist"
            className="relative rounded-xl"
          >
            <Heart className="size-5" />
            {wishlistCount > 0 && (
              <span className="absolute -right-1 -top-1 flex min-h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {wishlistCount}
              </span>
            )}
          </Button>

          {/* Cart Button with Mandatory Red Badge */}
          <Button
            type="button"
            variant={activeView === "cart" ? "secondary" : "ghost"}
            size="icon"
            onClick={onOpenCartDrawer}
            aria-label={`Shopping Cart (${cartCount} items)`}
            title="Shopping Cart"
            className="relative rounded-xl"
          >
            <ShoppingCart className="size-5" />
            {cartCount > 0 && (
              <span
                data-testid="shop-cart-badge"
                className="absolute -right-1 -top-1 flex min-h-4.5 min-w-4.5 items-center justify-center rounded-full bg-red-600 px-1 text-[10px] font-bold text-white shadow-sm"
              >
                {cartCount}
              </span>
            )}
          </Button>

          {/* User Account Pill */}
          <div className="hidden sm:flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-1 text-xs font-medium text-foreground ml-1">
            <User className="size-3.5 text-primary" />
            <span className="max-w-[90px] truncate">
              {isAuthenticated && user
                ? user.firstName || user.username || "Account"
                : "Guest"}
            </span>
          </div>
        </div>
      </div>

      {/* Category Quick Navigation Bar */}
      {categories.length > 0 && (
        <nav
          aria-label="Product categories"
          className="mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 pb-2.5 pt-0.5 no-scrollbar"
        >
          <button
            type="button"
            onClick={() => {
              onSelectCategory(null);
              onNavigate("catalog");
            }}
            className={cn(
              "shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
              !selectedCategorySlug && activeView === "catalog"
                ? "bg-primary text-primary-foreground"
                : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
            )}
          >
            All Categories
          </button>
          {categories.map((cat) => {
            const isSelected = selectedCategorySlug === cat.slug;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.slug);
                  onNavigate("catalog");
                }}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-colors",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted/60 text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {cat.name}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
};
