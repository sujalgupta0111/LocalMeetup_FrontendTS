export const SHOP_ENDPOINTS = {
  products: "/shop/products",
  productById: (id: string) => `/shop/products/${id}`,
  relatedProducts: (id: string) => `/shop/products/${id}/related`,
  searchSuggestions: "/shop/products/suggestions",
  categories: "/shop/categories",
  cart: "/shop/cart",
  cartItem: (itemId: string) => `/shop/cart/${itemId}`,
  reviews: (productId: string) => `/shop/products/${productId}/reviews`,
  checkout: "/shop/checkout",
  orders: "/shop/orders",
  orderById: (orderId: string) => `/shop/orders/${orderId}`,
} as const;

export const USE_MOCK_SHOP =
  import.meta.env.VITE_USE_MOCK_SHOP === "true" ||
  import.meta.env.VITE_USE_MOCK_SHOP === undefined;
