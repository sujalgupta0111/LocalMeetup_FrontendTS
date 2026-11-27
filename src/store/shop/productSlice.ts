import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  ShopProduct,
  ProductCategory,
  PaginatedProductsResponse,
  ShopCartItem,
  ShopOrder,
} from "@/types/shop";
import { shopStorage } from "@/utils/shop/storage";

export interface ShopProductState {
  items: ShopProduct[];
  total: number;
  page: number;
  totalPages: number;
  hasMore: boolean;
  categories: ProductCategory[];
  selectedProduct: ShopProduct | null;
  relatedProducts: ShopProduct[];
  buyNowItem: ShopCartItem | null;
  orders: ShopOrder[];
  isLoading: boolean;
  isLoadingDetails: boolean;
  error: string | null;
}

const initialState: ShopProductState = {
  items: [],
  total: 0,
  page: 1,
  totalPages: 1,
  hasMore: false,
  categories: [],
  selectedProduct: null,
  relatedProducts: [],
  buyNowItem: null,
  orders: shopStorage.getDemoOrders(),
  isLoading: false,
  isLoadingDetails: false,
  error: null,
};

export const shopProductSlice = createSlice({
  name: "shopProducts",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setLoadingDetails: (state, action: PayloadAction<boolean>) => {
      state.isLoadingDetails = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
      state.isLoadingDetails = false;
    },
    setProductsResponse: (
      state,
      action: PayloadAction<PaginatedProductsResponse>
    ) => {
      state.items = action.payload.items;
      state.total = action.payload.total;
      state.page = action.payload.page;
      state.totalPages = action.payload.totalPages;
      state.hasMore = action.payload.hasMore;
      state.isLoading = false;
      state.error = null;
    },
    setCategories: (state, action: PayloadAction<ProductCategory[]>) => {
      state.categories = action.payload;
    },
    setSelectedProduct: (state, action: PayloadAction<ShopProduct | null>) => {
      state.selectedProduct = action.payload;
      state.isLoadingDetails = false;
    },
    setRelatedProducts: (state, action: PayloadAction<ShopProduct[]>) => {
      state.relatedProducts = action.payload;
    },
    setBuyNowItem: (state, action: PayloadAction<ShopCartItem | null>) => {
      state.buyNowItem = action.payload;
    },
    setOrders: (state, action: PayloadAction<ShopOrder[]>) => {
      state.orders = action.payload;
    },
    addOrder: (state, action: PayloadAction<ShopOrder>) => {
      state.orders.unshift(action.payload);
    },
  },
});

export const {
  setLoading,
  setLoadingDetails,
  setError,
  setProductsResponse,
  setCategories,
  setSelectedProduct,
  setRelatedProducts,
  setBuyNowItem,
  setOrders,
  addOrder,
} = shopProductSlice.actions;

export default shopProductSlice.reducer;
