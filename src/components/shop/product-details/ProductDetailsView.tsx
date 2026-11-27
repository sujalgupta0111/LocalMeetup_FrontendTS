import React, { useState, useEffect } from "react";
import {
  ArrowLeft,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Truck,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useProductDetails, useProductReviews } from "@/hooks/shop";
import { ProductGallery } from "./ProductGallery";
import { ProductSpecs } from "./ProductSpecs";
import { PriceDisplay } from "../common/PriceDisplay";
import { RatingStars } from "../common/RatingStars";
import { StockBadge } from "../common/StockBadge";
import { EmptyState } from "../common/EmptyState";
import { ErrorState } from "../common/ErrorState";
import { ReviewList } from "../reviews/ReviewList";
import { ProductSection } from "../home/ProductSection";
import type { ShopProduct, ProductVariant } from "@/types/shop";
import { cn } from "@/lib/utils";

interface ProductDetailsViewProps {
  productId: string | null;
  wishlistIds: string[];
  onBack: () => void;
  onProductClick: (productId: string) => void;
  onAddToCart: (
    product: ShopProduct,
    quantity: number,
    variant?: ProductVariant
  ) => void;
  onBuyNow: (
    product: ShopProduct,
    quantity: number,
    variant?: ProductVariant
  ) => void;
  onToggleWishlist: (product: ShopProduct) => void;
}

export const ProductDetailsView: React.FC<ProductDetailsViewProps> = ({
  productId,
  wishlistIds,
  onBack,
  onProductClick,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}) => {
  const { product, relatedProducts, isLoading, error, refetch } =
    useProductDetails(productId);
  const {
    reviewsData,
    sortBy,
    setSortBy,
    isLoading: isLoadingReviews,
    isSubmitting: isSubmittingReview,
    isAuthenticated,
    submitReview,
  } = useProductReviews(productId);

  const [selectedVariant, setSelectedVariant] = useState<
    ProductVariant | undefined
  >(undefined);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
    setSelectedVariant(product?.variants?.[0]);
  }, [product]);

  if (isLoading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Spinner className="size-8 animate-spin text-primary" />
      </div>
    );
  }

  if (error) {
    return <ErrorState message={error} onRetry={refetch} />;
  }

  if (!product) {
    return (
      <EmptyState
        title="Product Not Found"
        description="The product you are looking for may have been removed or the ID is invalid."
        actionLabel="Back to Shop"
        onAction={onBack}
      />
    );
  }

  const isOutOfStock = product.availability === "out_of_stock";
  const isWishlisted = wishlistIds.includes(product.id);
  const effectivePrice = product.price + (selectedVariant?.priceDelta ?? 0);

  return (
    <div className="space-y-10">
      {/* Back Breadcrumb */}
      <Button
        type="button"
        variant="ghost"
        size="sm"
        onClick={onBack}
        className="gap-1.5 rounded-xl text-muted-foreground hover:text-foreground -ml-2"
      >
        <ArrowLeft className="size-4" />
        Back to Products
      </Button>

      {/* Main Details Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Left: Gallery */}
        <div className="lg:col-span-5">
          <ProductGallery images={product.images} productName={product.name} />
        </div>

        {/* Right: Info & Actions */}
        <div className="lg:col-span-7 space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                {product.brand} • {product.category}
              </span>
              <StockBadge
                availability={product.availability}
                stockCount={product.stockCount}
              />
            </div>

            <h1 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
              {product.name}
            </h1>

            <RatingStars
              rating={product.rating}
              reviewCount={product.reviewCount}
              size="md"
            />
          </div>

          <div className="border-y border-border/60 py-4">
            <PriceDisplay
              price={effectivePrice}
              originalPrice={product.originalPrice}
              discountPercentage={product.discountPercentage}
              size="lg"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              Inclusive of all taxes
            </p>
          </div>

          <p className="text-sm text-foreground/90 leading-relaxed">
            {product.description}
          </p>

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
                Select Option
              </span>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const active = selectedVariant?.id === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      disabled={!v.inStock}
                      onClick={() => setSelectedVariant(v)}
                      className={cn(
                        "flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all",
                        active
                          ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/25"
                          : "border-border bg-card text-foreground hover:bg-muted/60",
                        !v.inStock && "opacity-40 line-through cursor-not-allowed"
                      )}
                    >
                      {v.type === "color" && (
                        <span
                          className="size-3.5 rounded-full border border-border"
                          style={{ backgroundColor: v.value }}
                        />
                      )}
                      {v.label}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity Selector */}
          {!isOutOfStock && (
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                Quantity
              </span>
              <div className="inline-flex items-center rounded-xl border border-border bg-card">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1}
                  aria-label="Decrease quantity"
                  className="p-2 text-foreground hover:bg-muted disabled:opacity-40 rounded-l-xl"
                >
                  <Minus className="size-4" />
                </button>
                <span className="w-10 text-center text-sm font-bold text-foreground">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stockCount, q + 1))
                  }
                  disabled={quantity >= product.stockCount}
                  aria-label="Increase quantity"
                  className="p-2 text-foreground hover:bg-muted disabled:opacity-40 rounded-r-xl"
                >
                  <Plus className="size-4" />
                </button>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              size="lg"
              disabled={isOutOfStock}
              onClick={() => onAddToCart(product, quantity, selectedVariant)}
              className="flex-1 min-w-[160px] gap-2 rounded-2xl font-bold"
            >
              <ShoppingCart className="size-4.5" />
              Add to Cart
            </Button>

            <Button
              type="button"
              size="lg"
              disabled={isOutOfStock}
              onClick={() => onBuyNow(product, quantity, selectedVariant)}
              className="flex-1 min-w-[160px] gap-2 rounded-2xl font-bold shadow-md"
            >
              <Zap className="size-4.5" />
              Buy Now
            </Button>

            <Button
              type="button"
              variant="outline"
              size="icon-lg"
              onClick={() => onToggleWishlist(product)}
              aria-label="Toggle wishlist"
              className="rounded-2xl"
            >
              <Heart
                className={cn(
                  "size-5",
                  isWishlisted
                    ? "fill-rose-500 text-rose-500"
                    : "text-muted-foreground"
                )}
              />
            </Button>
          </div>

          {/* Delivery & Assurance */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-2xl border border-border/60 bg-muted/30 p-4 text-xs">
            <div className="flex items-center gap-2.5 text-foreground">
              <Truck className="size-4.5 text-primary shrink-0" />
              <span>{product.deliveryInfo || "Standard delivery in 2-4 days"}</span>
            </div>
            <div className="flex items-center gap-2.5 text-foreground">
              <ShieldCheck className="size-4.5 text-emerald-500 shrink-0" />
              <span>7-Day Replacement & Genuine Product</span>
            </div>
          </div>
        </div>
      </div>

      {/* Highlights & Specs */}
      <ProductSpecs
        highlights={product.highlights}
        specifications={product.specifications}
      />

      {/* Customer Reviews */}
      <ReviewList
        reviewsData={reviewsData}
        sortBy={sortBy}
        onSortChange={setSortBy}
        isLoading={isLoadingReviews}
        isAuthenticated={isAuthenticated}
        isSubmitting={isSubmittingReview}
        onSubmitReview={submitReview}
      />

      {/* Related Products */}
      <ProductSection
        title="Related & Similar Products"
        subtitle="Customers who viewed this item also explored"
        products={relatedProducts}
        wishlistIds={wishlistIds}
        onProductClick={onProductClick}
        onAddToCart={(p) => onAddToCart(p, 1)}
        onBuyNow={(p) => onBuyNow(p, 1)}
        onToggleWishlist={onToggleWishlist}
      />
    </div>
  );
};
