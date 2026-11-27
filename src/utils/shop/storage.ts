import type { ShopCartItem, ShippingAddress, ShopOrder } from "@/types/shop";

const STORAGE_KEYS = {
  CART: "hitter_shop_cart_v1",
  WISHLIST: "hitter_shop_wishlist_v1",
  ADDRESSES: "hitter_shop_addresses_v1",
  DEMO_ORDERS: "hitter_shop_demo_orders_v1",
} as const;

const safeParse = <T>(raw: string | null, fallback: T): T => {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
};

export const shopStorage = {
  getCartItems: (): ShopCartItem[] => {
    if (typeof window === "undefined") return [];
    return safeParse<ShopCartItem[]>(
      localStorage.getItem(STORAGE_KEYS.CART),
      []
    );
  },

  saveCartItems: (items: ShopCartItem[]): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors
    }
  },

  getWishlistIds: (): string[] => {
    if (typeof window === "undefined") return [];
    return safeParse<string[]>(
      localStorage.getItem(STORAGE_KEYS.WISHLIST),
      []
    );
  },

  saveWishlistIds: (ids: string[]): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(ids));
    } catch {
      // Ignore
    }
  },

  getAddresses: (): ShippingAddress[] => {
    if (typeof window === "undefined") return [];
    return safeParse<ShippingAddress[]>(
      localStorage.getItem(STORAGE_KEYS.ADDRESSES),
      []
    );
  },

  saveAddresses: (addresses: ShippingAddress[]): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(addresses));
    } catch {
      // Ignore
    }
  },

  getDemoOrders: (): ShopOrder[] => {
    if (typeof window === "undefined") return [];
    return safeParse<ShopOrder[]>(
      localStorage.getItem(STORAGE_KEYS.DEMO_ORDERS),
      []
    );
  },

  saveDemoOrders: (orders: ShopOrder[]): void => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(STORAGE_KEYS.DEMO_ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore
    }
  },
};
