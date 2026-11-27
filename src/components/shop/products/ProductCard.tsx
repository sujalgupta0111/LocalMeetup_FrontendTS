import React from "react";
import { Heart, ShoppingCart, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PriceDisplay } from "../common/PriceDisplay";
import { RatingStars } from "../common/RatingStars";
import { StockBadge } from "../common/StockBadge";
import { cn } from "@/lib/utils";
import type { ShopProduct } from "@/types/shop";

interface ProductCardProps {
  product: ShopProduct;
  isWishlisted?: boolean;
  onProductClick: (productId: string) => void;
  onAddToCart: (product: ShopProduct) => void;
  onBuyNow: (product: ShopProduct) => void;
  onToggleWishlist?: (product: ShopProduct) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  isWishlisted = false,
  onProductClick,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}) => {
  const isOutOfStock = product.availability === "out_of_stock";

  return (
    <article
      onClick={() => onProductClick(product.id)}
      className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md cursor-pointer"
    >
      {/* Top Media Container */}
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-muted">
          <img
            src={product.thumbnail}
            alt={product.name}
            loading="lazy"
            className={cn(
              "size-full object-cover transition-transform duration-300 group-hover:scale-105",
              isOutOfStock && "opacity-60 grayscale-[40%]"
            )}
          />

          {/* Discount Badge */}
          {product.discountPercentage > 0 && (
            <span className="absolute left-3 top-3 rounded-full bg-red-600 px-2.5 py-0.5 text-[11px] font-bold text-white shadow-sm">
              -{product.discountPercentage}%
            </span>
          )}

          {/* Wishlist Button */}
          {onToggleWishlist && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleWishlist(product);
              }}
              aria-label={
                isWishlisted ? "Remove from wishlist" : "Add to wishlist"
              }
              className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-background/85 text-foreground shadow-sm backdrop-blur-md transition-transform hover:scale-110 active:scale-95"
            >
              <Heart
                className={cn(
                  "size-4 transition-colors",
                  isWishlisted
                    ? "fill-rose-500 text-rose-500"
                    : "text-muted-foreground"
                )}
              />
            </button>
          )}
        </div>

        {/* Product Info */}
        <div className="p-4 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-primary">
              {product.brand}
            </span>
            <StockBadge
              availability={product.availability}
              stockCount={product.stockCount}
            />
          </div>

          <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-bold text-foreground leading-snug group-hover:text-primary transition-colors">
            {product.name}
          </h3>

          <RatingStars
            rating={product.rating}
            reviewCount={product.reviewCount}
            size="sm"
          />

          <PriceDisplay
            price={product.price}
            originalPrice={product.originalPrice}
            discountPercentage={product.discountPercentage}
            size="md"
            className="pt-1"
          />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2 border-t border-border/50 bg-muted/20 p-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={isOutOfStock}
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(product);
          }}
          className="gap-1.5 rounded-xl text-xs font-semibold"
        >
          <ShoppingCart className="size-3.5" />
          Add to Cart
        </Button>

        <Button
          type="button"
          size="sm"
          disabled={isOutOfStock}
          onClick={(e) => {
            e.stopPropagation();
            onBuyNow(product);
          }}
          className="gap-1.5 rounded-xl text-xs font-semibold"
        >
          <Zap className="size-3.5" />
          Buy Now
        </Button>
      </div>
    </article>
  );
};
