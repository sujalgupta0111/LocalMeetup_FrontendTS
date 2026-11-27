import { api } from "@/api/vartalap/client";
import { mockShopService } from "@/mocks/shop";
import { SHOP_ENDPOINTS, USE_MOCK_SHOP } from "./shopEndpoints";
import type { ShopOrder } from "@/types/shop";

export const orderApi = {
  getOrders: async (): Promise<ShopOrder[]> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.getDemoOrders();
    }

    try {
      const res = await api.get<{ data: ShopOrder[] }>(SHOP_ENDPOINTS.orders);
      return res.data.data;
    } catch {
      return mockShopService.getDemoOrders();
    }
  },
};
