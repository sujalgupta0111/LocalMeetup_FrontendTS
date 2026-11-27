import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { shopStorage } from "@/utils/shop/storage";

export interface WishlistState {
  productIds: string[];
}

const initialState: WishlistState = {
  productIds: shopStorage.getWishlistIds(),
};

export const shopWishlistSlice = createSlice({
  name: "shopWishlist",
  initialState,
  reducers: {
    toggleWishlistItem: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      if (state.productIds.includes(id)) {
        state.productIds = state.productIds.filter((pid) => pid !== id);
      } else {
        state.productIds.push(id);
      }
      shopStorage.saveWishlistIds(state.productIds);
    },
    removeWishlistItem: (state, action: PayloadAction<string>) => {
      state.productIds = state.productIds.filter((pid) => pid !== action.payload);
      shopStorage.saveWishlistIds(state.productIds);
    },
    clearWishlist: (state) => {
      state.productIds = [];
      shopStorage.saveWishlistIds([]);
    },
  },
});

export const { toggleWishlistItem, removeWishlistItem, clearWishlist } =
  shopWishlistSlice.actions;

export default shopWishlistSlice.reducer;
