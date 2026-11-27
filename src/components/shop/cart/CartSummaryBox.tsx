import React from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/utils/shop/pricing";
import type { CartSummary } from "@/types/shop";

interface CartSummaryBoxProps {
  summary: CartSummary;
  onCheckout?: () => void;
  checkoutLabel?: string;
  hideCheckoutButton?: boolean;
}

export const CartSummaryBox: React.FC<CartSummaryBoxProps> = ({
  summary,
  onCheckout,
  checkoutLabel = "Proceed to Checkout",
  hideCheckoutButton = false,
}) => {
  const remainingForFreeDelivery = Math.max(
    0,
    summary.freeDeliveryThreshold - summary.subtotal
  );

  return (
    <div className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4">
      <h3 className="text-base font-bold text-foreground border-b border-border/60 pb-3">
        Price Details ({summary.totalQuantity}{" "}
        {summary.totalQuantity === 1 ? "item" : "items"})
      </h3>

      {summary.subtotal > 0 && remainingForFreeDelivery > 0 && (
        <div className="rounded-xl bg-primary/10 px-3 py-2 text-xs font-medium text-primary">
          Add {formatPrice(remainingForFreeDelivery)} more to unlock{" "}
          <strong>FREE delivery</strong>!
        </div>
      )}

      <div className="space-y-2.5 text-sm">
        <div className="flex justify-between text-foreground">
          <span>Total MRP</span>
          <span>{formatPrice(summary.totalOriginalPrice)}</span>
        </div>

        {summary.totalDiscount > 0 && (
          <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-medium">
            <span>Discount on MRP</span>
            <span>-{formatPrice(summary.totalDiscount)}</span>
          </div>
        )}

        <div className="flex justify-between text-foreground">
          <span>Subtotal</span>
          <span className="font-semibold">{formatPrice(summary.subtotal)}</span>
        </div>

        <div className="flex justify-between text-foreground">
          <span>Delivery Charges</span>
          {summary.deliveryCharge === 0 ? (
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
              FREE
            </span>
          ) : (
            <span>{formatPrice(summary.deliveryCharge)}</span>
          )}
        </div>

        {summary.taxAmount > 0 && (
          <div className="flex justify-between text-foreground">
            <span>Estimated Tax</span>
            <span>{formatPrice(summary.taxAmount)}</span>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between border-t border-border pt-3 text-base font-extrabold text-foreground">
        <span>Total Payable</span>
        <span>{formatPrice(summary.finalPayable)}</span>
      </div>

      {summary.totalDiscount > 0 && (
        <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
          You save {formatPrice(summary.totalDiscount)} on this order!
        </p>
      )}

      {!hideCheckoutButton && onCheckout && (
        <Button
          type="button"
          size="lg"
          disabled={summary.totalQuantity === 0}
          onClick={onCheckout}
          className="w-full gap-2 rounded-xl font-bold shadow-sm"
        >
          {checkoutLabel}
          <ArrowRight className="size-4" />
        </Button>
      )}

      <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground pt-1">
        <ShieldCheck className="size-3.5 text-emerald-500" />
        <span>Safe and Secure Order Summary</span>
      </div>
    </div>
  );
};
