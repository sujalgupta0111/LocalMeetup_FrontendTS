import { useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { productApi } from "@/api/shop";
import {
  setLoadingDetails,
  setSelectedProduct,
  setRelatedProducts,
  setError,
} from "@/store/shop/productSlice";

export const useProductDetails = (productId: string | null) => {
  const dispatch = useDispatch<AppDispatch>();
  const { selectedProduct, relatedProducts, isLoadingDetails, error } =
    useSelector((state: RootState) => state.shopProducts);

  const loadDetails = useCallback(async () => {
    if (!productId) {
      dispatch(setSelectedProduct(null));
      return;
    }

    try {
      dispatch(setLoadingDetails(true));
      dispatch(setError(null));
      const [product, related] = await Promise.all([
        productApi.getProductById(productId),
        productApi.getRelatedProducts(productId),
      ]);
      dispatch(setSelectedProduct(product));
      dispatch(setRelatedProducts(related));
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to load product details";
      dispatch(setError(msg));
    }
  }, [dispatch, productId]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  return {
    product: selectedProduct,
    relatedProducts,
    isLoading: isLoadingDetails,
    error,
    refetch: loadDetails,
  };
};
