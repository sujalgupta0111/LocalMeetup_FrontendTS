import React from "react";
import { ArrowLeft, Heart, ShoppingCart, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EmptyState } from "../common/EmptyState";
import { PriceDisplay } from "../common/PriceDisplay";
import { MOCK_PRODUCTS } from "@/mocks/shop/mockProducts";
import type { ShopProduct } from "@/types/shop";

interface WishlistViewProps {
  wishlistIds: string[];
  onBackToShop: () => void;
  onProductClick: (productId: string) => void;
  onMoveToCart: (product: ShopProduct) => void;
  onRemoveFromWishlist: (productId: string) => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
  wishlistIds,
  onBackToShop,
  onProductClick,
  onMoveToCart,
  onRemoveFromWishlist,
}) => {
  const wishlistedProducts = MOCK_PRODUCTS.filter((p) =>
    wishlistIds.includes(p.id)
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onBackToShop}
          className="gap-1.5 rounded-xl -ml-2"
        >
          <ArrowLeft className="size-4" />
          Shop
        </Button>
        <h1 className="text-2xl font-extrabold text-foreground">
          My Wishlist ({wishlistedProducts.length})
        </h1>
      </div>

      {wishlistedProducts.length === 0 ? (
        <EmptyState
          title="Your Wishlist is Empty"
          description="Tap the heart icon on any product to save it here for later."
          actionLabel="Discover Products"
          onAction={onBackToShop}
          icon={<Heart className="size-8" />}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {wishlistedProducts.map((product) => (
            <div
              key={product.id}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-border bg-card shadow-sm"
            >
              <div
                onClick={() => onProductClick(product.id)}
                className="cursor-pointer"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-muted">
                  <img
                    src={product.thumbnail}
                    alt={product.name}
                    className="size-full object-cover"
                  />
                </div>
                <div className="p-4 space-y-1.5">
                  <span className="text-[10px] font-bold uppercase text-primary">
                    {product.brand}
                  </span>
                  <h3 className="text-sm font-bold text-foreground line-clamp-2">
                    {product.name}
                  </h3>
                  <PriceDisplay
                    price={product.price}
                    originalPrice={product.originalPrice}
                    discountPercentage={product.discountPercentage}
                    size="sm"
                  />
                </div>
              </div>

              <div className="flex gap-2 border-t border-border/50 p-3">
                <Button
                  type="button"
                  size="sm"
                  disabled={product.availability === "out_of_stock"}
                  onClick={() => {
                    onMoveToCart(product);
                    onRemoveFromWishlist(product.id);
                  }}
                  className="flex-1 gap-1.5 rounded-xl text-xs font-semibold"
                >
                  <ShoppingCart className="size-3.5" />
                  Move to Cart
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="icon-sm"
                  onClick={() => onRemoveFromWishlist(product.id)}
                  aria-label="Remove from wishlist"
                  className="rounded-xl text-muted-foreground hover:text-destructive"
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
