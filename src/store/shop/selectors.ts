import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/store/store";
import type { ShopCartItem } from "@/types/shop";
import { calculateCartSummary } from "@/utils/shop/pricing";

export const selectCartItems = (state: RootState): ShopCartItem[] =>
  state.cart.items as unknown as ShopCartItem[];

export const selectCartTotalQuantity = createSelector(
  [selectCartItems],
  (items) => items.reduce((total, item) => total + item.quantity, 0)
);

export const selectCartSummary = createSelector([selectCartItems], (items) =>
  calculateCartSummary(items)
);

export const selectWishlistIds = (state: RootState): string[] =>
  state.shopWishlist.productIds;

export const selectWishlistCount = createSelector(
  [selectWishlistIds],
  (ids) => ids.length
);

export const selectShopFilters = (state: RootState) => state.shopFilters;

export const selectActiveFilterCount = createSelector(
  [selectShopFilters],
  (filters) => {
    let count = 0;
    if (filters.categories.length > 0) count += filters.categories.length;
    if (filters.brands.length > 0) count += filters.brands.length;
    if (filters.minPrice > 0 || filters.maxPrice < 50000) count += 1;
    if (filters.minRating > 0) count += 1;
    if (filters.minDiscount > 0) count += 1;
    if (filters.inStockOnly) count += 1;
    return count;
  }
);
