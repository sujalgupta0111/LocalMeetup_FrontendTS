import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ProductFilterState, ProductSortOption } from "@/types/shop";

export const DEFAULT_MIN_PRICE = 0;
export const DEFAULT_MAX_PRICE = 50000;

const initialState: ProductFilterState = {
  searchQuery: "",
  categories: [],
  brands: [],
  minPrice: DEFAULT_MIN_PRICE,
  maxPrice: DEFAULT_MAX_PRICE,
  minRating: 0,
  minDiscount: 0,
  inStockOnly: false,
  sortBy: "relevance",
  page: 1,
  limit: 12,
};

export const shopFilterSlice = createSlice({
  name: "shopFilters",
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
      state.page = 1;
    },
    toggleCategoryFilter: (state, action: PayloadAction<string>) => {
      const slug = action.payload;
      if (state.categories.includes(slug)) {
        state.categories = state.categories.filter((c) => c !== slug);
      } else {
        state.categories.push(slug);
      }
      state.page = 1;
    },
    setSingleCategory: (state, action: PayloadAction<string | null>) => {
      state.categories = action.payload ? [action.payload] : [];
      state.page = 1;
    },
    toggleBrandFilter: (state, action: PayloadAction<string>) => {
      const brand = action.payload;
      if (state.brands.includes(brand)) {
        state.brands = state.brands.filter((b) => b !== brand);
      } else {
        state.brands.push(brand);
      }
      state.page = 1;
    },
    setPriceRange: (state, action: PayloadAction<[number, number]>) => {
      state.minPrice = action.payload[0];
      state.maxPrice = action.payload[1];
      state.page = 1;
    },
    setMinRating: (state, action: PayloadAction<number>) => {
      state.minRating = action.payload;
      state.page = 1;
    },
    setMinDiscount: (state, action: PayloadAction<number>) => {
      state.minDiscount = action.payload;
      state.page = 1;
    },
    setInStockOnly: (state, action: PayloadAction<boolean>) => {
      state.inStockOnly = action.payload;
      state.page = 1;
    },
    setSortBy: (state, action: PayloadAction<ProductSortOption>) => {
      state.sortBy = action.payload;
      state.page = 1;
    },
    setPage: (state, action: PayloadAction<number>) => {
      state.page = Math.max(1, action.payload);
    },
    resetFilters: () => initialState,
  },
});

export const {
  setSearchQuery,
  toggleCategoryFilter,
  setSingleCategory,
  toggleBrandFilter,
  setPriceRange,
  setMinRating,
  setMinDiscount,
  setInStockOnly,
  setSortBy,
  setPage,
  resetFilters,
} = shopFilterSlice.actions;

export default shopFilterSlice.reducer;
