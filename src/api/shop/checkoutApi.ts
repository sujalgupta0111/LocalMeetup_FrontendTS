import { api } from "@/api/vartalap/client";
import { mockShopService } from "@/mocks/shop";
import { SHOP_ENDPOINTS, USE_MOCK_SHOP } from "./shopEndpoints";
import type { CheckoutRequest, ShopOrder } from "@/types/shop";

export const checkoutApi = {
  isDemoCheckout: (): boolean => USE_MOCK_SHOP,

  placeOrder: async (payload: CheckoutRequest): Promise<ShopOrder> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.placeDemoOrder(payload);
    }

    const res = await api.post<{ data: ShopOrder }>(
      SHOP_ENDPOINTS.checkout,
      payload
    );
    return res.data.data;
  },
};
