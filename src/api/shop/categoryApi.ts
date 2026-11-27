import { api } from "@/api/vartalap/client";
import { mockShopService } from "@/mocks/shop";
import { SHOP_ENDPOINTS, USE_MOCK_SHOP } from "./shopEndpoints";
import type { ProductCategory } from "@/types/shop";

export const categoryApi = {
  getCategories: async (): Promise<ProductCategory[]> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.getCategories();
    }

    try {
      const res = await api.get<{ data: ProductCategory[] }>(
        SHOP_ENDPOINTS.categories
      );
      return res.data.data;
    } catch {
      return mockShopService.getCategories();
    }
  },
};
