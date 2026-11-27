import React, { useState, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useProducts,
  useProductFilters,
  useCart,
  useWishlist,
} from "@/hooks/shop";
import { mockShopService, MOCK_PRODUCTS } from "@/mocks/shop";
import {
  ShopLayout,
  HeroSection,
  CategoryStrip,
  ProductSection,
  ProductGrid,
  FilterSidebar,
  SortDropdown,
  MobileFilterSheet,
  ProductDetailsView,
  CartDrawer,
  CartView,
  CheckoutView,
  OrdersView,
  WishlistView,
  ErrorState,
} from "@/components/shop";
import type { ShopProduct, ProductVariant, ShopViewMode } from "@/types/shop";

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const activeView =
    (searchParams.get("view") as ShopViewMode | null) || "home";
  const activeProductId = searchParams.get("productId");

  const { products, total, page, totalPages, categories, isLoading, error, refetch } =
    useProducts();
  const {
    filters,
    activeFilterCount,
    toggleCategory,
    selectCategory,
    toggleBrand,
    changePriceRange,
    resetPriceRange,
    changeMinRating,
    changeMinDiscount,
    toggleInStockOnly,
    changeSortBy,
    changePage,
    clearAllFilters,
  } = useProductFilters();
  const { addItemToCart, initiateBuyNow } = useCart();
  const { wishlistIds, toggleWishlist, removeFromWishlist } = useWishlist();

  const allBrands = useMemo(() => mockShopService.getAllBrands(), []);

  const navigateView = useCallback(
    (view: ShopViewMode, productId?: string) => {
      const next = new URLSearchParams(searchParams);
      if (view === "home") {
        next.delete("view");
      } else {
        next.set("view", view);
      }
      if (productId) {
        next.set("productId", productId);
      } else {
        next.delete("productId");
      }
      setSearchParams(next, { replace: false });
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
    [searchParams, setSearchParams]
  );

  const handleProductClick = useCallback(
    (productId: string) => {
      navigateView("product-details", productId);
    },
    [navigateView]
  );

  const handleBuyNow = useCallback(
    (product: ShopProduct, quantity = 1, variant?: ProductVariant) => {
      const item = initiateBuyNow(product, quantity, variant);
      if (item) {
        navigateView("checkout");
      }
    },
    [initiateBuyNow, navigateView]
  );

  // Derived collections for the Homepage
  const homeSections = useMemo(() => {
    const featured = MOCK_PRODUCTS.filter((p) => p.isFeatured);
    const trending = MOCK_PRODUCTS.filter((p) => p.isTrending);
    const bestSellers = MOCK_PRODUCTS.filter((p) => p.isBestSeller);
    const newArrivals = MOCK_PRODUCTS.filter((p) => p.isNewArrival);
    const recommended = MOCK_PRODUCTS.filter((p) => p.isRecommended);
    const topRated = [...MOCK_PRODUCTS].sort((a, b) => b.rating - a.rating);
    const discounted = [...MOCK_PRODUCTS].sort(
      (a, b) => b.discountPercentage - a.discountPercentage
    );

    return {
      featured,
      trending,
      bestSellers,
      newArrivals,
      recommended,
      topRated,
      discounted,
    };
  }, []);

  // Automatically switch to catalog view when a user searches from home
  const handleSearchSubmit = useCallback(
    (query: string) => {
      if (query.trim() && activeView === "home") {
        navigateView("catalog");
      }
    },
    [activeView, navigateView]
  );

  const showCatalogInsteadOfHome =
    activeView === "home" &&
    (Boolean(filters.searchQuery.trim()) || activeFilterCount > 0);

  const resolvedView: ShopViewMode = showCatalogInsteadOfHome
    ? "catalog"
    : activeView;

  return (
    <ShopLayout
      activeView={resolvedView}
      categories={categories}
      selectedCategorySlug={filters.categories[0]}
      onNavigate={(v) => navigateView(v)}
      onSelectCategory={(slug) => selectCategory(slug)}
      onOpenCartDrawer={() => setCartDrawerOpen(true)}
      onSearchSubmit={handleSearchSubmit}
    >
      {/* 1. Storefront Homepage */}
      {resolvedView === "home" && (
        <div className="space-y-10">
          <HeroSection
            onExploreCatalog={() => {
              clearAllFilters();
              navigateView("catalog");
            }}
            onExploreDeals={() => {
              clearAllFilters();
              changeSortBy("discount_desc");
              navigateView("catalog");
            }}
          />

          <CategoryStrip
            categories={categories}
            onSelectCategory={(slug) => {
              selectCategory(slug);
              navigateView("catalog");
            }}
          />

          <ProductSection
            title="Featured Products"
            subtitle="Handpicked essentials from top brands"
            products={homeSections.featured}
            wishlistIds={wishlistIds}
            onViewAll={() => navigateView("catalog")}
            onProductClick={handleProductClick}
            onAddToCart={(p) => addItemToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
            onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
          />

          <ProductSection
            title="Trending Now"
            subtitle="Most popular picks this week"
            products={homeSections.trending}
            wishlistIds={wishlistIds}
            onViewAll={() => {
              changeSortBy("popular");
              navigateView("catalog");
            }}
            onProductClick={handleProductClick}
            onAddToCart={(p) => addItemToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
            onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
          />

          <ProductSection
            title="Best Sellers"
            subtitle="Customer favorites with proven reliability"
            products={homeSections.bestSellers}
            wishlistIds={wishlistIds}
            onViewAll={() => {
              changeSortBy("popular");
              navigateView("catalog");
            }}
            onProductClick={handleProductClick}
            onAddToCart={(p) => addItemToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
            onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
          />

          <ProductSection
            title="New Arrivals"
            subtitle="Fresh drops just added to the catalog"
            products={homeSections.newArrivals}
            wishlistIds={wishlistIds}
            onViewAll={() => {
              changeSortBy("newest");
              navigateView("catalog");
            }}
            onProductClick={handleProductClick}
            onAddToCart={(p) => addItemToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
            onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
          />

          <ProductSection
            title="Recommended For You"
            products={homeSections.recommended}
            wishlistIds={wishlistIds}
            onProductClick={handleProductClick}
            onAddToCart={(p) => addItemToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
            onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
          />

          <ProductSection
            title="Top Rated"
            products={homeSections.topRated}
            wishlistIds={wishlistIds}
            onViewAll={() => {
              changeSortBy("rating_desc");
              navigateView("catalog");
            }}
            onProductClick={handleProductClick}
            onAddToCart={(p) => addItemToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
            onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
          />

          <ProductSection
            title="Biggest Discounts"
            products={homeSections.discounted}
            wishlistIds={wishlistIds}
            onViewAll={() => {
              changeSortBy("discount_desc");
              navigateView("catalog");
            }}
            onProductClick={handleProductClick}
            onAddToCart={(p) => addItemToCart(p, 1)}
            onBuyNow={(p) => handleBuyNow(p, 1)}
            onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
          />
        </div>
      )}

      {/* 2. Catalog / Search & Filters View */}
      {resolvedView === "catalog" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Desktop Sidebar */}
          <div className="hidden lg:block lg:col-span-3">
            <div className="sticky top-32">
              <FilterSidebar
                filters={filters}
                categories={categories}
                brands={allBrands}
                activeFilterCount={activeFilterCount}
                onToggleCategory={toggleCategory}
                onToggleBrand={toggleBrand}
                onChangePriceRange={changePriceRange}
                onResetPriceRange={resetPriceRange}
                onChangeMinRating={changeMinRating}
                onChangeMinDiscount={changeMinDiscount}
                onToggleInStockOnly={toggleInStockOnly}
                onClearAll={clearAllFilters}
              />
            </div>
          </div>

          {/* Product Results */}
          <div className="lg:col-span-9 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border bg-card px-4 py-3">
              <div className="flex items-center gap-3">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setMobileFilterOpen(true)}
                  className="lg:hidden gap-1.5 rounded-xl"
                >
                  <SlidersHorizontal className="size-3.5" />
                  Filters
                  {activeFilterCount > 0 && ` (${activeFilterCount})`}
                </Button>
                <p className="text-xs font-medium text-muted-foreground">
                  Showing <strong className="text-foreground">{total}</strong>{" "}
                  {total === 1 ? "product" : "products"}
                  {filters.searchQuery && (
                    <>
                      {" "}
                      for{" "}
                      <strong className="text-primary">
                        "{filters.searchQuery}"
                      </strong>
                    </>
                  )}
                </p>
              </div>

              <SortDropdown value={filters.sortBy} onChange={changeSortBy} />
            </div>

            {error ? (
              <ErrorState message={error} onRetry={refetch} />
            ) : (
              <ProductGrid
                products={products}
                isLoading={isLoading}
                wishlistIds={wishlistIds}
                onProductClick={handleProductClick}
                onAddToCart={(p) => addItemToCart(p, 1)}
                onBuyNow={(p) => handleBuyNow(p, 1)}
                onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
                onClearFilters={clearAllFilters}
              />
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-4">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page <= 1}
                  onClick={() => changePage(page - 1)}
                  className="rounded-xl"
                >
                  Previous
                </Button>
                <span className="text-xs font-semibold text-muted-foreground px-3">
                  Page {page} of {totalPages}
                </span>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={page >= totalPages}
                  onClick={() => changePage(page + 1)}
                  className="rounded-xl"
                >
                  Next
                </Button>
              </div>
            )}
          </div>

          {/* Mobile Filter Sheet */}
          <MobileFilterSheet
            open={mobileFilterOpen}
            onOpenChange={setMobileFilterOpen}
            filters={filters}
            categories={categories}
            brands={allBrands}
            activeFilterCount={activeFilterCount}
            onToggleCategory={toggleCategory}
            onToggleBrand={toggleBrand}
            onChangePriceRange={changePriceRange}
            onResetPriceRange={resetPriceRange}
            onChangeMinRating={changeMinRating}
            onChangeMinDiscount={changeMinDiscount}
            onToggleInStockOnly={toggleInStockOnly}
            onClearAll={clearAllFilters}
          />
        </div>
      )}

      {/* 3. Product Details View */}
      {resolvedView === "product-details" && (
        <ProductDetailsView
          productId={activeProductId}
          wishlistIds={wishlistIds}
          onBack={() => navigateView("catalog")}
          onProductClick={handleProductClick}
          onAddToCart={addItemToCart}
          onBuyNow={handleBuyNow}
          onToggleWishlist={(p) => toggleWishlist(p.id, p.name)}
        />
      )}

      {/* 4. Full Cart View */}
      {resolvedView === "cart" && (
        <CartView
          onBackToShop={() => navigateView("home")}
          onProceedToCheckout={() => navigateView("checkout")}
          onProductClick={handleProductClick}
        />
      )}

      {/* 5. Checkout View */}
      {resolvedView === "checkout" && (
        <CheckoutView
          onBackToShop={() => navigateView("home")}
          onViewOrders={() => navigateView("orders")}
        />
      )}

      {/* 6. Orders View */}
      {resolvedView === "orders" && (
        <OrdersView
          onBackToShop={() => navigateView("home")}
          onProductClick={handleProductClick}
        />
      )}

      {/* 7. Wishlist View */}
      {resolvedView === "wishlist" && (
        <WishlistView
          wishlistIds={wishlistIds}
          onBackToShop={() => navigateView("home")}
          onProductClick={handleProductClick}
          onMoveToCart={(p) => addItemToCart(p, 1)}
          onRemoveFromWishlist={removeFromWishlist}
        />
      )}

      {/* Slide-over Quick Cart Drawer */}
      <CartDrawer
        open={cartDrawerOpen}
        onOpenChange={setCartDrawerOpen}
        onViewFullCart={() => navigateView("cart")}
        onProceedToCheckout={() => navigateView("checkout")}
        onProductClick={handleProductClick}
      />
    </ShopLayout>
  );
};

export default ShopPage;
