import React from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "../products/ProductCard";
import type { ShopProduct } from "@/types/shop";

interface ProductSectionProps {
  title: string;
  subtitle?: string;
  products: ShopProduct[];
  wishlistIds?: string[];
  onViewAll?: () => void;
  onProductClick: (productId: string) => void;
  onAddToCart: (product: ShopProduct) => void;
  onBuyNow: (product: ShopProduct) => void;
  onToggleWishlist?: (product: ShopProduct) => void;
}

export const ProductSection: React.FC<ProductSectionProps> = ({
  title,
  subtitle,
  products,
  wishlistIds = [],
  onViewAll,
  onProductClick,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}) => {
  if (products.length === 0) return null;

  return (
    <section className="space-y-4">
      <div className="flex items-end justify-between gap-2">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-foreground">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>
          )}
        </div>
        {onViewAll && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onViewAll}
            className="gap-1 text-xs font-semibold text-primary hover:text-primary/80"
          >
            View All
            <ArrowRight className="size-3.5" />
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.slice(0, 4).map((product) => (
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
    </section>
  );
};
