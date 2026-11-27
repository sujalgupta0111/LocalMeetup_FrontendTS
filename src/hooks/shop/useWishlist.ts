import { useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "@/store/store";
import {
  toggleWishlistItem,
  removeWishlistItem,
} from "@/store/shop/wishlistSlice";
import { selectWishlistIds, selectWishlistCount } from "@/store/shop/selectors";
import { notification } from "@/utils/notificationUtils";

export const useWishlist = () => {
  const dispatch = useDispatch<AppDispatch>();
  const wishlistIds = useSelector(selectWishlistIds);
  const wishlistCount = useSelector(selectWishlistCount);

  const isWishlisted = useCallback(
    (productId: string) => wishlistIds.includes(productId),
    [wishlistIds]
  );

  const toggleWishlist = useCallback(
    (productId: string, productName?: string) => {
      const exists = wishlistIds.includes(productId);
      dispatch(toggleWishlistItem(productId));
      if (exists) {
        notification.info(
          productName
            ? `Removed "${productName}" from wishlist`
            : "Removed from wishlist"
        );
      } else {
        notification.success(
          productName
            ? `Saved "${productName}" to wishlist`
            : "Saved to wishlist"
        );
      }
    },
    [dispatch, wishlistIds]
  );

  const removeFromWishlist = useCallback(
    (productId: string) => {
      dispatch(removeWishlistItem(productId));
      notification.info("Removed from wishlist");
    },
    [dispatch]
  );

  return {
    wishlistIds,
    wishlistCount,
    isWishlisted,
    toggleWishlist,
    removeFromWishlist,
  };
};
