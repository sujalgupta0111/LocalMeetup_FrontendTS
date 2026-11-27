# E-commerce Shopping Module (`ShopPage`)

## 1. Overview

The **Shop** module integrates a full-featured e-commerce storefront into the existing React + TypeScript application while preserving all existing modules (`Viber`, `Posts`, `Tweets`, `Vartalap`, and `Auth`).

Key capabilities:
- Storefront homepage with Hero banners, Shop by Category strip, and curated product collections (Featured, Trending, Best Sellers, New Arrivals, Recommended, Top Rated, Biggest Discounts).
- Debounced product search with live suggestions and clear action.
- Multi-facet filtering (category, brand, dual-thumb price range slider, customer rating, discount percentage, availability) + 7 sorting options.
- Product details view with image gallery, variant selection, stock badges, highlights, specifications, related products, and customer reviews.
- Persistent shopping cart with total-quantity badge (`bg-red-600`) and distinct **Add to Cart** vs **Buy Now** flows.
- Structured 4-step demo checkout (Address management with Zod validation, Order Summary, Extensible Payment interface with explicit demo confirmation, Order Confirmation).
- Wishlist and Order History views.
- Full Light and Dark mode integration using existing Tailwind CSS v4 design tokens.

---

## 2. Folder Structure

```
src/
├── pages/
│   └── ShopPage.tsx                 # Main entry point (directly under src/pages/)
├── components/shop/
│   ├── layout/                      # ShopHeader (red cart badge), ShopLayout
│   ├── common/                      # PriceDisplay, RatingStars, StockBadge, EmptyState, ErrorState
│   ├── home/                        # HeroSection, CategoryStrip, ProductSection
│   ├── products/                    # ProductCard, ProductGrid, ProductCardSkeleton
│   ├── search/                      # SearchBar (debounced + suggestions)
│   ├── filters/                     # FilterSidebar (dual-thumb Slider), SortDropdown, MobileFilterSheet
│   ├── product-details/             # ProductGallery, ProductSpecs, ProductDetailsView
│   ├── reviews/                     # ReviewSummary, ReviewForm, ReviewList
│   ├── cart/                        # CartItemRow, CartSummaryBox, CartDrawer, CartView
│   ├── checkout/                    # AddressStep, PaymentStep, OrderConfirmationStep, CheckoutView
│   ├── orders/                      # OrdersView
│   ├── wishlist/                    # WishlistView
│   └── index.ts
├── hooks/shop/                      # useProducts, useProductDetails, useProductSearch, useProductFilters,
│                                    # useCart, useCartCount, useCartSummary, useWishlist, useProductReviews, useCheckout
├── api/shop/                        # shopEndpoints, productApi, categoryApi, cartApi, reviewApi, checkoutApi, orderApi
├── store/shop/                      # cartSlice (re-export), productSlice, filterSlice, wishlistSlice, selectors
├── types/shop/                      # shop.types.ts
├── validations/shop/                # shopValidations.ts (Zod schemas)
├── utils/shop/                      # pricing.ts, storage.ts
└── mocks/shop/                      # mockCategories, mockProducts, mockReviews, mockShopService
```

---

## 3. Main Entry Point (`src/pages/ShopPage.tsx`)

`ShopPage.tsx` lives directly under `src/pages/ShopPage.tsx` (not `src/pages/shop/`). It coordinates internal views (`home`, `catalog`, `product-details`, `cart`, `checkout`, `orders`, `wishlist`) synchronized with URL query parameters (`?view=...&productId=...`).

### Manual Route Integration Example

```tsx
import ShopPage from "@/pages/ShopPage";

// In src/routes/routepaths/dashboardRoutes.tsx (replace ComingSoon placeholder):
{
  path: dashboardRouteSegments.shop,
  element: <ShopPage />,
},
```

---

## 4. Store Integration

- **`cart`** (`src/store/slices/cartSlice.ts`): Preserved in-place so the global `Header.tsx` cart icon continues to update automatically. Enhanced backward-compatibly with `localStorage` persistence, `quantity` support in `addToCart`, and `variantId` matching.
- **`shopProducts`** (`src/store/shop/productSlice.ts`): Products catalog, categories, selected product details, related products, `buyNowItem` (isolated from `cart`), and demo orders.
- **`shopFilters`** (`src/store/shop/filterSlice.ts`): Search query, categories, brands, `[minPrice, maxPrice]` range, rating, discount, availability, sort option, and pagination.
- **`shopWishlist`** (`src/store/shop/wishlistSlice.ts`): Persisted wishlist product IDs.
- **Memoized Selectors** (`src/store/shop/selectors.ts`): `selectCartTotalQuantity`, `selectCartSummary`, `selectActiveFilterCount`, `selectWishlistCount`.

---

## 5. Add to Cart vs Buy Now

- **Add to Cart**: Adds product (with selected quantity & variant) to `state.cart.items`, persists to `localStorage`, updates the red cart badge immediately, and shows a `notification.success` toast.
- **Buy Now**: Stores the item in `state.shopProducts.buyNowItem` and navigates directly to the `checkout` view without modifying or duplicating `state.cart.items`.

---

## 6. API Contracts, Mock/Demo Configuration & Environment Variables

All services in `src/api/shop/` reuse the centralized Axios client (`@/api/vartalap/client`) and fall back to `mockShopService` when `VITE_USE_MOCK_SHOP` is `"true"` or undefined:

- `VITE_USE_MOCK_SHOP=false` enables live backend requests against:
  - `GET /shop/products`
  - `GET /shop/products/:id`
  - `GET /shop/products/:id/related`
  - `GET /shop/products/suggestions`
  - `GET /shop/categories`
  - `GET/PUT /shop/cart`
  - `GET/POST /shop/products/:id/reviews`
  - `POST /shop/checkout`
  - `GET /shop/orders`

**Important Demo Separations**:
- **Checkout**: In demo mode, `PaymentStep` displays a clear notice that no live payment gateway is connected and requires explicit user confirmation before recording a `DEMO-ORD-*` local order.
- **Reviews**: Sample reviews are explicitly labeled `Sample Review`, and submitting a review requires `state.auth.isAuthenticated` and runs in local `Demo Review Mode` until backend review APIs are deployed.

---

## 7. Extending the Module

1. **Live Backend Switch**: Set `VITE_USE_MOCK_SHOP=false` in `.env` once backend `/shop/*` endpoints are deployed.
2. **Payment Gateways**: Extend `PAYMENT_OPTIONS` in `src/components/shop/checkout/PaymentStep.tsx` and handle gateway tokens inside `src/api/shop/checkoutApi.ts`.
3. **Sub-routes**: Optionally mount `ShopPage` on `/shop` or `/dashboard/shop` and pass/read URL params for deep linking.
