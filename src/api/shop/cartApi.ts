import { api } from "@/api/vartalap/client";
import { shopStorage } from "@/utils/shop/storage";
import { SHOP_ENDPOINTS, USE_MOCK_SHOP } from "./shopEndpoints";
import type { ShopCartItem } from "@/types/shop";

export const cartApi = {
  getCart: async (): Promise<ShopCartItem[]> => {
    if (USE_MOCK_SHOP) {
      return shopStorage.getCartItems();
    }

    try {
      const res = await api.get<{ data: ShopCartItem[] }>(SHOP_ENDPOINTS.cart);
      return res.data.data;
    } catch {
      return shopStorage.getCartItems();
    }
  },

  syncCart: async (items: ShopCartItem[]): Promise<ShopCartItem[]> => {
    shopStorage.saveCartItems(items);
    if (USE_MOCK_SHOP) {
      return items;
    }

    try {
      const res = await api.put<{ data: ShopCartItem[] }>(SHOP_ENDPOINTS.cart, {
        items,
      });
      return res.data.data;
    } catch {
      return items;
    }
  },
};
