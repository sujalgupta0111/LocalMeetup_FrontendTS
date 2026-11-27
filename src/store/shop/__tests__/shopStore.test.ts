import { describe, it, expect, beforeEach } from "vitest";
import cartReducer, {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "@/store/slices/cartSlice";
import filterReducer, {
  setSearchQuery,
  toggleCategoryFilter,
  toggleBrandFilter,
  setPriceRange,
  setMinRating,
  setSortBy,
  resetFilters,
} from "@/store/shop/filterSlice";
import wishlistReducer, {
  toggleWishlistItem,
  clearWishlist,
} from "@/store/shop/wishlistSlice";
import { calculateCartSummary } from "@/utils/shop/pricing";
import type { ShopCartItem } from "@/types/shop";

describe("Shop Store Slices", () => {
  beforeEach(() => {
    if (typeof localStorage !== "undefined" && typeof localStorage.clear === "function") {
      localStorage.clear();
    }
  });

  describe("cartSlice", () => {
    it("should add items, merge same product+variant, and calculate total quantity", () => {
      let state = cartReducer(undefined, { type: "@@INIT" });
      state = cartReducer(
        state,
        addToCart({
          id: "prod-101",
          name: "Headphones",
          price: 1000,
          quantity: 2,
          variantId: "v-blk",
        })
      );
      state = cartReducer(
        state,
        addToCart({
          id: "prod-102",
          name: "Watch",
          price: 500,
          quantity: 3,
        })
      );

      const totalQty = state.items.reduce((sum, i) => sum + i.quantity, 0);
      expect(totalQty).toBe(5);
      expect(state.totalPrice).toBe(3500);

      // Adding same product+variant merges quantity instead of duplicating
      state = cartReducer(
        state,
        addToCart({
          id: "prod-101",
          name: "Headphones",
          price: 1000,
          quantity: 1,
          variantId: "v-blk",
        })
      );
      expect(state.items.length).toBe(2);
      expect(state.items[0].quantity).toBe(3);
    });

    it("should update quantity and remove item when quantity <= 0", () => {
      let state = cartReducer(undefined, { type: "@@INIT" });
      state = cartReducer(
        state,
        addToCart({ id: "p1", name: "Item 1", price: 200, quantity: 2 })
      );
      state = cartReducer(
        state,
        updateQuantity({ productId: "p1", quantity: 4 })
      );
      expect(state.items[0].quantity).toBe(4);
      expect(state.totalPrice).toBe(800);

      state = cartReducer(
        state,
        updateQuantity({ productId: "p1", quantity: 0 })
      );
      expect(state.items.length).toBe(0);
    });

    it("should remove item and clear cart", () => {
      let state = cartReducer(undefined, { type: "@@INIT" });
      state = cartReducer(
        state,
        addToCart({ id: "p1", name: "Item 1", price: 100 })
      );
      state = cartReducer(
        state,
        addToCart({ id: "p2", name: "Item 2", price: 200 })
      );

      state = cartReducer(state, removeFromCart("p1"));
      expect(state.items.length).toBe(1);

      state = cartReducer(state, clearCart());
      expect(state.items.length).toBe(0);
      expect(state.totalPrice).toBe(0);
    });
  });

  describe("filterSlice", () => {
    it("should update search, categories, brands, price range, rating, sort and reset", () => {
      let state = filterReducer(undefined, { type: "@@INIT" });
      state = filterReducer(state, setSearchQuery("sony"));
      state = filterReducer(state, toggleCategoryFilter("audio"));
      state = filterReducer(state, toggleBrandFilter("Sony"));
      state = filterReducer(state, setPriceRange([1000, 30000]));
      state = filterReducer(state, setMinRating(4.5));
      state = filterReducer(state, setSortBy("price_asc"));

      expect(state.searchQuery).toBe("sony");
      expect(state.categories).toEqual(["audio"]);
      expect(state.brands).toEqual(["Sony"]);
      expect(state.minPrice).toBe(1000);
      expect(state.maxPrice).toBe(30000);
      expect(state.minRating).toBe(4.5);
      expect(state.sortBy).toBe("price_asc");

      state = filterReducer(state, resetFilters());
      expect(state.searchQuery).toBe("");
      expect(state.categories).toEqual([]);
      expect(state.sortBy).toBe("relevance");
    });
  });

  describe("wishlistSlice", () => {
    it("should toggle and clear wishlist items", () => {
      let state = wishlistReducer(undefined, { type: "@@INIT" });
      state = wishlistReducer(state, toggleWishlistItem("prod-101"));
      expect(state.productIds).toEqual(["prod-101"]);

      state = wishlistReducer(state, toggleWishlistItem("prod-101"));
      expect(state.productIds).toEqual([]);

      state = wishlistReducer(state, toggleWishlistItem("prod-102"));
      state = wishlistReducer(state, clearWishlist());
      expect(state.productIds).toEqual([]);
    });
  });

  describe("calculateCartSummary", () => {
    it("should compute delivery fee below threshold and free delivery above threshold", () => {
      const lowItems: ShopCartItem[] = [
        { id: "1", name: "Small", price: 200, originalPrice: 250, quantity: 1 },
      ];
      const lowSummary = calculateCartSummary(lowItems);
      expect(lowSummary.deliveryCharge).toBe(49);
      expect(lowSummary.totalDiscount).toBe(50);
      expect(lowSummary.finalPayable).toBe(249);

      const highItems: ShopCartItem[] = [
        { id: "2", name: "Big", price: 1000, originalPrice: 1200, quantity: 1 },
      ];
      const highSummary = calculateCartSummary(highItems);
      expect(highSummary.deliveryCharge).toBe(0);
      expect(highSummary.finalPayable).toBe(1000);
    });
  });
});
