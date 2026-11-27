import React from "react";
import { ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { useCheckout } from "@/hooks/shop";
import { AddressStep } from "./AddressStep";
import { PaymentStep } from "./PaymentStep";
import { OrderConfirmationStep } from "./OrderConfirmationStep";
import { CartSummaryBox } from "../cart/CartSummaryBox";
import { EmptyState } from "../common/EmptyState";
import { formatPrice } from "@/utils/shop/pricing";

interface CheckoutViewProps {
  onBackToShop: () => void;
  onViewOrders: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  onBackToShop,
  onViewOrders,
}) => {
  const {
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
    isDemoCheckout,
    isPlacingOrder,
    confirmedOrder,
    placeOrder,
    resetCheckoutSession,
  } = useCheckout();

  if (confirmedOrder) {
    return (
      <OrderConfirmationStep
        order={confirmedOrder}
        onContinueShopping={() => {
          resetCheckoutSession();
          onBackToShop();
        }}
        onViewOrders={() => {
          resetCheckoutSession();
          onViewOrders();
        }}
      />
    );
  }

  if (checkoutItems.length === 0) {
    return (
      <EmptyState
        title="No Items in Checkout"
        description="Add products to your cart or click Buy Now on a product to begin checkout."
        actionLabel="Return to Shop"
        onAction={onBackToShop}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={() => {
            resetCheckoutSession();
            onBackToShop();
          }}
          className="gap-1.5 rounded-xl -ml-2"
        >
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <div>
          <h1 className="text-2xl font-extrabold text-foreground">Checkout</h1>
          {isBuyNowFlow && (
            <p className="text-xs font-semibold text-primary">
              Express Buy Now Checkout (Cart items remain untouched)
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Steps 1, 2, 3 */}
        <div className="lg:col-span-8 space-y-6">
          <AddressStep
            addresses={addresses}
            selectedAddressId={selectedAddressId}
            onSelectAddress={setSelectedAddressId}
            onSaveAddress={saveAddress}
            onDeleteAddress={deleteAddress}
          />

          {/* Step 2: Order Items Summary */}
          <div className="rounded-2xl border border-border bg-card p-5 space-y-3">
            <div className="flex items-center gap-2">
              <ShoppingBag className="size-5 text-primary" />
              <h2 className="text-base font-bold text-foreground">
                2. Order Summary ({summary.totalQuantity}{" "}
                {summary.totalQuantity === 1 ? "item" : "items"})
              </h2>
            </div>

            <div className="divide-y divide-border/40">
              {checkoutItems.map((item) => (
                <div
                  key={`${item.id}-${item.variantId || "default"}`}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        className="size-12 rounded-xl object-cover border border-border shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-foreground truncate">
                        {item.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        Qty: {item.quantity}
                        {item.variantLabel ? ` • ${item.variantLabel}` : ""}
                      </p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-foreground shrink-0">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <PaymentStep
            selectedMethod={paymentMethod}
            onSelectMethod={setPaymentMethod}
            isDemoCheckout={isDemoCheckout}
            demoModeConfirmed={demoModeConfirmed}
            onToggleDemoConfirmed={setDemoModeConfirmed}
          />
        </div>

        {/* Right: Payable Summary & Place Order */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 space-y-4">
            <CartSummaryBox summary={summary} hideCheckoutButton />

            <Button
              type="button"
              size="lg"
              disabled={isPlacingOrder}
              onClick={placeOrder}
              className="w-full gap-2 rounded-2xl font-bold shadow-md"
            >
              {isPlacingOrder && <Spinner className="size-4 animate-spin" />}
              {isDemoCheckout ? "Place Demo Order" : "Place Order"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
