import { useState, useEffect, useCallback } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { reviewApi } from "@/api/shop";
import { notification } from "@/utils/notificationUtils";
import type { ProductReviewsResponse } from "@/types/shop";

export const useProductReviews = (productId: string | null) => {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  const [data, setData] = useState<ProductReviewsResponse | null>(null);
  const [sortBy, setSortBy] = useState<"newest" | "highest" | "lowest">(
    "newest"
  );
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchReviews = useCallback(async () => {
    if (!productId) return;
    try {
      setIsLoading(true);
      const res = await reviewApi.getProductReviews(productId, sortBy);
      setData(res);
    } catch {
      notification.error("Failed to load product reviews");
    } finally {
      setIsLoading(false);
    }
  }, [productId, sortBy]);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  const submitReview = useCallback(
    async (payload: { rating: number; title: string; description: string }) => {
      if (!productId) return false;
      if (!isAuthenticated || !user) {
        notification.warning("Please sign in to submit a review");
        return false;
      }

      try {
        setIsSubmitting(true);
        await reviewApi.submitReview(productId, {
          userId: user.id || "auth-user",
          userName: user.firstName || user.username || "Customer",
          ...payload,
        });
        notification.success("Review submitted (Demo Mode)");
        await fetchReviews();
        return true;
      } catch {
        notification.error("Failed to submit review");
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [productId, isAuthenticated, user, fetchReviews]
  );

  return {
    reviewsData: data,
    sortBy,
    setSortBy,
    isLoading,
    isSubmitting,
    isAuthenticated,
    submitReview,
  };
};
