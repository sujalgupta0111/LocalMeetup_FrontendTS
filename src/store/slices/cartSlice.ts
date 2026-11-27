
import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { ShopCartItem } from "@/types/shop";
import { shopStorage } from "@/utils/shop/storage";

export interface Product {
  id: string | number;
  name: string;
  price: number;
  quantity?: number;
  variantId?: string;
  [key: string]: unknown;
}

export interface CartItem extends Product {
  quantity: number;
}

interface CartState {
  items: CartItem[];
  totalPrice: number;
}

interface UpdateQuantityPayload {
  productId: Product["id"];
  quantity: number;
  variantId?: string;
}

interface RemoveItemPayload {
  productId: Product["id"];
  variantId?: string;
}

const calculateTotalPrice = (items: CartItem[]): number =>
  items.reduce((total, item) => total + item.price * item.quantity, 0);

const persistedItems = shopStorage.getCartItems() as CartItem[];

const initialState: CartState = {
  items: persistedItems,
  totalPrice: calculateTotalPrice(persistedItems),
};

const matchesItem = (
  item: CartItem,
  productId: Product["id"],
  variantId?: string
): boolean => {
  if (item.id !== productId) return false;
  if (variantId !== undefined) return item.variantId === variantId;
  return true;
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const addQty = Math.max(1, product.quantity ?? 1);

      const existingItem = state.items.find(
        (item) =>
          item.id === product.id && item.variantId === product.variantId
      );

      if (existingItem) {
        existingItem.quantity = Math.min(99, existingItem.quantity + addQty);
      } else {
        state.items.push({
          ...product,
          quantity: Math.min(99, addQty),
        });
      }

      state.totalPrice = calculateTotalPrice(state.items);
      shopStorage.saveCartItems(state.items as unknown as ShopCartItem[]);
    },

    removeFromCart: (
      state,
      action: PayloadAction<Product["id"] | RemoveItemPayload>
    ) => {
      const payload = action.payload;
      const productId =
        typeof payload === "object" && payload !== null
          ? payload.productId
          : payload;
      const variantId =
        typeof payload === "object" && payload !== null
          ? payload.variantId
          : undefined;

      state.items = state.items.filter(
        (item) => !matchesItem(item, productId, variantId)
      );

      state.totalPrice = calculateTotalPrice(state.items);
      shopStorage.saveCartItems(state.items as unknown as ShopCartItem[]);
    },

    updateQuantity: (
      state,
      action: PayloadAction<UpdateQuantityPayload>
    ) => {
      const { productId, quantity, variantId } = action.payload;

      const item = state.items.find((item) =>
        matchesItem(item, productId, variantId)
      );

      if (item) {
        if (quantity <= 0) {
          state.items = state.items.filter(
            (i) => !matchesItem(i, productId, variantId)
          );
        } else {
          item.quantity = Math.min(99, quantity);
        }
      }

      state.totalPrice = calculateTotalPrice(state.items);
      shopStorage.saveCartItems(state.items as unknown as ShopCartItem[]);
    },

    clearCart: (state) => {
      state.items = [];
      state.totalPrice = 0;
      shopStorage.saveCartItems([]);
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;

