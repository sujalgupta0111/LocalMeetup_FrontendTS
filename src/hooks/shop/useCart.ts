import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/store/store";
import {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
} from "@/store/shop/cartSlice";
import { setBuyNowItem } from "@/store/shop/productSlice";
import { selectCartItems } from "@/store/shop/selectors";
import { notification } from "@/utils/notificationUtils";
import type { ShopProduct, ProductVariant, ShopCartItem } from "@/types/shop";

export const useCart = () => {
  const dispatch = useDispatch<AppDispatch>();
  const items = useSelector(selectCartItems);

  const addItemToCart = useCallback(
    (
      product: ShopProduct,
      quantity = 1,
      variant?: ProductVariant
    ): boolean => {
      if (product.availability === "out_of_stock" || product.stockCount <= 0) {
        notification.error("This product is currently out of stock");
        return false;
      }

      const unitPrice = product.price + (variant?.priceDelta ?? 0);

      dispatch(
        addToCart({
          id: product.id,
          name: product.name,
          brand: product.brand,
          price: unitPrice,
          originalPrice: product.originalPrice,
          discountPercentage: product.discountPercentage,
          image: product.thumbnail,
          quantity,
          variantId: variant?.id,
          variantLabel: variant?.label,
          maxStock: product.stockCount,
        })
      );

      notification.success(`Added "${product.name}" to your cart`);
      return true;
    },
    [dispatch]
  );

  const initiateBuyNow = useCallback(
    (
      product: ShopProduct,
      quantity = 1,
      variant?: ProductVariant
    ): ShopCartItem | null => {
      if (product.availability === "out_of_stock" || product.stockCount <= 0) {
        notification.error("This product is currently out of stock");
        return null;
      }

      const unitPrice = product.price + (variant?.priceDelta ?? 0);
      const buyNowPayload: ShopCartItem = {
        id: product.id,
        name: product.name,
        brand: product.brand,
        price: unitPrice,
        originalPrice: product.originalPrice,
        discountPercentage: product.discountPercentage,
        image: product.thumbnail,
        quantity: Math.max(1, Math.min(99, quantity)),
        variantId: variant?.id,
        variantLabel: variant?.label,
        maxStock: product.stockCount,
      };

      // Isolated from regular cart items so Buy Now never duplicates cart entries
      dispatch(setBuyNowItem(buyNowPayload));
      return buyNowPayload;
    },
    [dispatch]
  );

  const removeItem = useCallback(
    (productId: string, variantId?: string) => {
      dispatch(removeFromCart({ productId, variantId }));
      notification.info("Item removed from cart");
    },
    [dispatch]
  );

  const changeItemQuantity = useCallback(
    (productId: string, quantity: number, variantId?: string) => {
      dispatch(updateQuantity({ productId, quantity, variantId }));
      if (quantity <= 0) {
        notification.info("Item removed from cart");
      } else {
        notification.success("Cart quantity updated", 2000);
      }
    },
    [dispatch]
  );

  const emptyCart = useCallback(() => {
    dispatch(clearCart());
    notification.info("Shopping cart cleared");
  }, [dispatch]);

  return {
    items,
    addItemToCart,
    initiateBuyNow,
    removeItem,
    changeItemQuantity,
    emptyCart,
  };
};
