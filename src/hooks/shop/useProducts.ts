import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { productApi, categoryApi } from "@/api/shop";
import {
  setLoading,
  setError,
  setProductsResponse,
  setCategories,
} from "@/store/shop/productSlice";

export const useProducts = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { items, total, page, totalPages, hasMore, categories, isLoading, error } =
    useSelector((state: RootState) => state.shopProducts);
  const filters = useSelector((state: RootState) => state.shopFilters);

  const fetchProducts = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const res = await productApi.getProducts(filters);
      dispatch(setProductsResponse(res));
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to load products";
      dispatch(setError(msg));
    }
  }, [dispatch, filters]);

  const fetchCategories = useCallback(async () => {
    if (categories.length > 0) return;
    try {
      const cats = await categoryApi.getCategories();
      dispatch(setCategories(cats));
    } catch {
      // Categories failure is non-blocking
    }
  }, [dispatch, categories.length]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  return {
    products: items,
    total,
    page,
    totalPages,
    hasMore,
    categories,
    isLoading,
    error,
    refetch: fetchProducts,
  };
};
