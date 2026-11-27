import React from "react";
import { ProductCard } from "./ProductCard";
import { ProductCardSkeleton } from "./ProductCardSkeleton";
import { EmptyState } from "../common/EmptyState";
import type { ShopProduct } from "@/types/shop";

interface ProductGridProps {
  products: ShopProduct[];
  isLoading?: boolean;
  wishlistIds?: string[];
  onProductClick: (productId: string) => void;
  onAddToCart: (product: ShopProduct) => void;
  onBuyNow: (product: ShopProduct) => void;
  onToggleWishlist?: (product: ShopProduct) => void;
  onClearFilters?: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  isLoading = false,
  wishlistIds = [],
  onProductClick,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  onClearFilters,
}) => {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <ProductCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <EmptyState
        title="No matching products found"
        description="Try adjusting your search query, price range, or active filters to discover more items."
        actionLabel={onClearFilters ? "Clear All Filters" : undefined}
        onAction={onClearFilters}
      />
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          isWishlisted={wishlistIds.includes(product.id)}
          onProductClick={onProductClick}
          onAddToCart={onAddToCart}
          onBuyNow={onBuyNow}
          onToggleWishlist={onToggleWishlist}
        />
      ))}
    </div>
  );
};
