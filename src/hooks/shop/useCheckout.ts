import { useState, useCallback, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { checkoutApi } from "@/api/shop";
import { clearCart } from "@/store/shop/cartSlice";
import { setBuyNowItem, addOrder } from "@/store/shop/productSlice";
import { selectCartItems } from "@/store/shop/selectors";
import { calculateCartSummary } from "@/utils/shop/pricing";
import { shopStorage } from "@/utils/shop/storage";
import { notification } from "@/utils/notificationUtils";
import type {
  ShippingAddress,
  PaymentMethodType,
  ShopOrder,
} from "@/types/shop";

export const useCheckout = () => {
  const dispatch = useDispatch<AppDispatch>();
  const cartItems = useSelector(selectCartItems);
  const buyNowItem = useSelector(
    (state: RootState) => state.shopProducts.buyNowItem
  );

  const isBuyNowFlow = Boolean(buyNowItem);
  const checkoutItems = useMemo(
    () => (buyNowItem ? [buyNowItem] : cartItems),
    [buyNowItem, cartItems]
  );
  const summary = useMemo(
    () => calculateCartSummary(checkoutItems),
    [checkoutItems]
  );

  const [addresses, setAddresses] = useState<ShippingAddress[]>(() =>
    shopStorage.getAddresses()
  );
  const [selectedAddressId, setSelectedAddressId] = useState<string>(() => {
    const saved = shopStorage.getAddresses();
    return saved.find((a) => a.isDefault)?.id || saved[0]?.id || "";
  });
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodType>("cod");
  const [demoModeConfirmed, setDemoModeConfirmed] = useState(false);
  const [isPlacingOrder, setIsPlacingOrder] = useState(false);
  const [confirmedOrder, setConfirmedOrder] = useState<ShopOrder | null>(null);

  const saveAddress = useCallback((address: Omit<ShippingAddress, "id">, editId?: string) => {
    setAddresses((prev) => {
      let next: ShippingAddress[];
      if (editId) {
        next = prev.map((a) => (a.id === editId ? { ...address, id: editId } : a));
      } else {
        const newAddr: ShippingAddress = {
          ...address,
          id: `addr-${Date.now()}`,
        };
        next = [...prev, newAddr];
        setSelectedAddressId(newAddr.id);
      }
      shopStorage.saveAddresses(next);
      return next;
    });
    notification.success(editId ? "Address updated" : "Address saved");
  }, []);

  const deleteAddress = useCallback(
    (id: string) => {
      setAddresses((prev) => {
        const next = prev.filter((a) => a.id !== id);
        shopStorage.saveAddresses(next);
        if (selectedAddressId === id) {
          setSelectedAddressId(next[0]?.id || "");
        }
        return next;
      });
      notification.info("Address removed");
    },
    [selectedAddressId]
  );

  const placeOrder = useCallback(async (): Promise<ShopOrder | null> => {
    const selectedAddress = addresses.find((a) => a.id === selectedAddressId);
    if (!selectedAddress) {
      notification.error("Please select or add a delivery address");
      return null;
    }

    if (checkoutItems.length === 0) {
      notification.error("No items to checkout");
      return null;
    }

    if (checkoutApi.isDemoCheckout() && !demoModeConfirmed) {
      notification.warning(
        "Please acknowledge that this is a demo checkout simulation"
      );
      return null;
    }

    try {
      setIsPlacingOrder(true);
      const order = await checkoutApi.placeOrder({
        items: checkoutItems,
        address: selectedAddress,
        paymentMethod,
        isBuyNow: isBuyNowFlow,
        demoModeConfirmed,
      });

      dispatch(addOrder(order));
      setConfirmedOrder(order);

      if (isBuyNowFlow) {
        dispatch(setBuyNowItem(null));
      } else {
        dispatch(clearCart());
      }

      notification.success(
        order.isDemoOrder
          ? `Demo order ${order.orderId} recorded`
          : `Order ${order.orderId} placed!`
      );
      return order;
    } catch {
      notification.error("Failed to place order");
      return null;
    } finally {
      setIsPlacingOrder(false);
    }
  }, [
    addresses,
    selectedAddressId,
    checkoutItems,
    paymentMethod,
    isBuyNowFlow,
    demoModeConfirmed,
    dispatch,
  ]);

  const resetCheckoutSession = useCallback(() => {
    setConfirmedOrder(null);
    dispatch(setBuyNowItem(null));
  }, [dispatch]);

  return {
    checkoutItems,
    summary,
    isBuyNowFlow,
    addresses,
    selectedAddressId,
    setSelectedAddressId,
    saveAddress,
    deleteAddress,
    paymentMethod,
    setPaymentMethod,
    demoModeConfirmed,
    setDemoModeConfirmed,
    isDemoCheckout: checkoutApi.isDemoCheckout(),
    isPlacingOrder,
    confirmedOrder,
    placeOrder,
    resetCheckoutSession,
  };
};
