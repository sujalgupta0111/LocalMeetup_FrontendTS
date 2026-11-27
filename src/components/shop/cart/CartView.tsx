import React from "react";
import { ArrowLeft, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useCart, useCartSummary } from "@/hooks/shop";
import { CartItemRow } from "./CartItemRow";
import { CartSummaryBox } from "./CartSummaryBox";
import { EmptyState } from "../common/EmptyState";

interface CartViewProps {
  onBackToShop: () => void;
  onProceedToCheckout: () => void;
  onProductClick: (productId: string) => void;
}

export const CartView: React.FC<CartViewProps> = ({
  onBackToShop,
  onProceedToCheckout,
  onProductClick,
}) => {
  const { items, removeItem, changeItemQuantity, emptyCart } = useCart();
  const summary = useCartSummary();

  if (items.length === 0) {
    return (
      <div className="space-y-4">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onBackToShop}
          className="gap-1.5 rounded-xl -ml-2"
        >
          <ArrowLeft className="size-4" />
          Continue Shopping
        </Button>
        <EmptyState
          title="Your Shopping Cart is Empty"
          description="Looks like you haven't added anything to your cart yet. Explore our latest products and deals."
          actionLabel="Browse Products"
          onAction={onBackToShop}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onBackToShop}
            className="gap-1.5 rounded-xl -ml-2"
          >
            <ArrowLeft className="size-4" />
            Shop
          </Button>
          <h1 className="text-2xl font-extrabold text-foreground">
            Shopping Cart ({summary.totalQuantity})
          </h1>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={emptyCart}
          className="gap-1.5 rounded-xl text-destructive hover:text-destructive"
        >
          <Trash2 className="size-3.5" />
          Clear Cart
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Items */}
        <div className="lg:col-span-8 rounded-2xl border border-border bg-card px-5 py-2 shadow-sm">
          {items.map((item) => (
            <CartItemRow
              key={`${item.id}-${item.variantId || "default"}`}
              item={item}
              onUpdateQuantity={(qty) =>
                changeItemQuantity(item.id, qty, item.variantId)
              }
              onRemove={() => removeItem(item.id, item.variantId)}
              onProductClick={onProductClick}
            />
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-28">
            <CartSummaryBox
              summary={summary}
              onCheckout={onProceedToCheckout}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
