import { api } from "@/api/vartalap/client";
import { mockShopService } from "@/mocks/shop";
import { SHOP_ENDPOINTS, USE_MOCK_SHOP } from "./shopEndpoints";
import type { ProductReview, ProductReviewsResponse } from "@/types/shop";

export const reviewApi = {
  getProductReviews: async (
    productId: string,
    sortBy: "newest" | "highest" | "lowest" = "newest"
  ): Promise<ProductReviewsResponse> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.getProductReviews(productId, sortBy);
    }

    try {
      const res = await api.get<{ data: ProductReviewsResponse }>(
        SHOP_ENDPOINTS.reviews(productId),
        { params: { sortBy } }
      );
      return res.data.data;
    } catch {
      return mockShopService.getProductReviews(productId, sortBy);
    }
  },

  submitReview: async (
    productId: string,
    payload: {
      userId: string;
      userName: string;
      rating: number;
      title: string;
      description: string;
    }
  ): Promise<ProductReview> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.addDemoReview(productId, {
        ...payload,
        isVerifiedPurchase: false,
      });
    }

    const res = await api.post<{ data: ProductReview }>(
      SHOP_ENDPOINTS.reviews(productId),
      payload
    );
    return res.data.data;
  },
};
