import { api } from "@/api/vartalap/client";
import { mockShopService } from "@/mocks/shop";
import { SHOP_ENDPOINTS, USE_MOCK_SHOP } from "./shopEndpoints";
import type {
  ShopProduct,
  ProductFilterState,
  PaginatedProductsResponse,
} from "@/types/shop";

export const productApi = {
  getProducts: async (
    filters: Partial<ProductFilterState> = {}
  ): Promise<PaginatedProductsResponse> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.getProducts(filters);
    }

    try {
      const res = await api.get<{ data: PaginatedProductsResponse }>(
        SHOP_ENDPOINTS.products,
        { params: filters }
      );
      return res.data.data;
    } catch {
      return mockShopService.getProducts(filters);
    }
  },

  getProductById: async (id: string): Promise<ShopProduct | null> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.getProductById(id);
    }

    try {
      const res = await api.get<{ data: ShopProduct }>(
        SHOP_ENDPOINTS.productById(id)
      );
      return res.data.data;
    } catch {
      return mockShopService.getProductById(id);
    }
  },

  getRelatedProducts: async (productId: string): Promise<ShopProduct[]> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.getRelatedProducts(productId);
    }

    try {
      const res = await api.get<{ data: ShopProduct[] }>(
        SHOP_ENDPOINTS.relatedProducts(productId)
      );
      return res.data.data;
    } catch {
      return mockShopService.getRelatedProducts(productId);
    }
  },

  getSearchSuggestions: async (query: string): Promise<string[]> => {
    if (USE_MOCK_SHOP) {
      return mockShopService.getSearchSuggestions(query);
    }

    try {
      const res = await api.get<{ data: string[] }>(
        SHOP_ENDPOINTS.searchSuggestions,
        { params: { q: query } }
      );
      return res.data.data;
    } catch {
      return mockShopService.getSearchSuggestions(query);
    }
  },
};
