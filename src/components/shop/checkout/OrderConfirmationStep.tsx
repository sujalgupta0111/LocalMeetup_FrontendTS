import React from "react";
import { CheckCircle2, Package, MapPin, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatPrice } from "@/utils/shop/pricing";
import type { ShopOrder } from "@/types/shop";

interface OrderConfirmationStepProps {
  order: ShopOrder;
  onContinueShopping: () => void;
  onViewOrders: () => void;
}

export const OrderConfirmationStep: React.FC<OrderConfirmationStepProps> = ({
  order,
  onContinueShopping,
  onViewOrders,
}) => {
  return (
    <div className="mx-auto max-w-2xl rounded-3xl border border-border bg-card p-6 sm:p-8 shadow-sm space-y-6">
      <div className="flex flex-col items-center text-center space-y-2">
        <div className="flex size-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500">
          <CheckCircle2 className="size-9" />
        </div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-extrabold text-foreground">
            {order.isDemoOrder ? "Demo Order Recorded" : "Order Confirmed!"}
          </h1>
          {order.isDemoOrder && (
            <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30">
              Demo Mode
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          Order Reference:{" "}
          <strong className="text-foreground">{order.orderId}</strong>
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-2xl border border-border/60 bg-muted/20 p-4 text-xs">
        <div className="space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-foreground">
            <MapPin className="size-3.5 text-primary" />
            Delivery Address
          </div>
          <p className="text-muted-foreground">{order.address.fullName}</p>
          <p className="text-muted-foreground">
            {order.address.addressLine1}, {order.address.city},{" "}
            {order.address.state} {order.address.postalCode}
          </p>
        </div>

        <div className="space-y-1">
          <div className="flex items-center gap-1.5 font-bold text-foreground">
            <Calendar className="size-3.5 text-primary" />
            Delivery & Payment Status
          </div>
          <p className="text-muted-foreground">
            Estimated: <strong>{order.estimatedDelivery}</strong>
          </p>
          <p className="text-muted-foreground">
            Payment Status:{" "}
            <strong className="uppercase">{order.paymentStatus}</strong>
          </p>
        </div>
      </div>

      {/* Items */}
      <div className="space-y-2">
        <h3 className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-1.5">
          <Package className="size-3.5" />
          Items ({order.summary.totalQuantity})
        </h3>
        <div className="divide-y divide-border/40 rounded-xl border border-border/60 px-4">
          {order.items.map((item) => (
            <div
              key={`${item.id}-${item.variantId || "default"}`}
              className="flex items-center justify-between py-2.5 text-sm"
            >
              <div className="min-w-0 pr-4">
                <p className="font-semibold text-foreground truncate">
                  {item.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  Qty: {item.quantity}
                  {item.variantLabel ? ` • ${item.variantLabel}` : ""}
                </p>
              </div>
              <span className="font-bold text-foreground shrink-0">
                {formatPrice(item.price * item.quantity)}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-border pt-4 text-base font-extrabold text-foreground">
        <span>Total Amount</span>
        <span>{formatPrice(order.summary.finalPayable)}</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onViewOrders}
          className="rounded-xl font-semibold"
        >
          View Order History
        </Button>
        <Button
          type="button"
          onClick={onContinueShopping}
          className="rounded-xl font-bold"
        >
          Continue Shopping
        </Button>
      </div>
    </div>
  );
};
