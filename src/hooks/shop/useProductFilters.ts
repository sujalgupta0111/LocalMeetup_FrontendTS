import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/store/store";
import {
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
  DEFAULT_MIN_PRICE,
  DEFAULT_MAX_PRICE,
} from "@/store/shop/filterSlice";
import {
  selectShopFilters,
  selectActiveFilterCount,
} from "@/store/shop/selectors";
import type { ProductSortOption } from "@/types/shop";

export const useProductFilters = () => {
  const dispatch = useDispatch<AppDispatch>();
  const filters = useSelector(selectShopFilters);
  const activeFilterCount = useSelector(selectActiveFilterCount);

  const toggleCategory = useCallback(
    (slug: string) => dispatch(toggleCategoryFilter(slug)),
    [dispatch]
  );

  const selectCategory = useCallback(
    (slug: string | null) => dispatch(setSingleCategory(slug)),
    [dispatch]
  );

  const toggleBrand = useCallback(
    (brand: string) => dispatch(toggleBrandFilter(brand)),
    [dispatch]
  );

  const changePriceRange = useCallback(
    (range: [number, number]) => dispatch(setPriceRange(range)),
    [dispatch]
  );

  const resetPriceRange = useCallback(
    () => dispatch(setPriceRange([DEFAULT_MIN_PRICE, DEFAULT_MAX_PRICE])),
    [dispatch]
  );

  const changeMinRating = useCallback(
    (rating: number) => dispatch(setMinRating(rating)),
    [dispatch]
  );

  const changeMinDiscount = useCallback(
    (discount: number) => dispatch(setMinDiscount(discount)),
    [dispatch]
  );

  const toggleInStockOnly = useCallback(
    (val: boolean) => dispatch(setInStockOnly(val)),
    [dispatch]
  );

  const changeSortBy = useCallback(
    (sort: ProductSortOption) => dispatch(setSortBy(sort)),
    [dispatch]
  );

  const changePage = useCallback(
    (page: number) => dispatch(setPage(page)),
    [dispatch]
  );

  const clearAllFilters = useCallback(
    () => dispatch(resetFilters()),
    [dispatch]
  );

  return {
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
  };
};
