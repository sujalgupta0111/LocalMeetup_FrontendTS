import type { CartSummary, ShopCartItem } from "@/types/shop";

export const FREE_DELIVERY_THRESHOLD = 499;
export const STANDARD_DELIVERY_CHARGE = 49;
export const TAX_RATE = 0.0; // Set to 0 or configurable tax rate if backend requires

export const formatPrice = (amount: number, currency = "₹"): string => {
  return `${currency}${amount.toLocaleString("en-IN", {
    maximumFractionDigits: 0,
  })}`;
};

export const calculateDiscountPercent = (
  price: number,
  originalPrice: number
): number => {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
};

export const calculateCartSummary = (items: ShopCartItem[]): CartSummary => {
  const totalQuantity = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalOriginalPrice = items.reduce(
    (sum, item) => sum + (item.originalPrice ?? item.price) * item.quantity,
    0
  );
  const totalDiscount = Math.max(0, totalOriginalPrice - subtotal);
  const deliveryCharge =
    subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD
      ? 0
      : STANDARD_DELIVERY_CHARGE;
  const taxAmount = Math.round(subtotal * TAX_RATE);
  const finalPayable = subtotal + deliveryCharge + taxAmount;

  return {
    totalQuantity,
    subtotal,
    totalOriginalPrice,
    totalDiscount,
    deliveryCharge,
    taxAmount,
    finalPayable,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
  };
};
