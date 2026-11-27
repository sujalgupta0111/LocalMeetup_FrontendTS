import React from "react";
import { ShoppingCart } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { useCart, useCartSummary } from "@/hooks/shop";
import { CartItemRow } from "./CartItemRow";
import { formatPrice } from "@/utils/shop/pricing";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onViewFullCart: () => void;
  onProceedToCheckout: () => void;
  onProductClick: (productId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  open,
  onOpenChange,
  onViewFullCart,
  onProceedToCheckout,
  onProductClick,
}) => {
  const { items, removeItem, changeItemQuantity } = useCart();
  const summary = useCartSummary();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex h-full w-full flex-col bg-card p-0 sm:max-w-md"
      >
        <SheetHeader className="border-b border-border px-5 py-4">
          <SheetTitle className="flex items-center gap-2 text-base font-bold">
            <ShoppingCart className="size-5 text-primary" />
            Shopping Cart ({summary.totalQuantity})
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
            <div className="mb-3 flex size-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground">
              <ShoppingCart className="size-7" />
            </div>
            <p className="text-sm font-bold text-foreground">
              Your cart is empty
            </p>
            <p className="mt-1 text-xs text-muted-foreground max-w-xs">
              Add items from the storefront to see them here.
            </p>
          </div>
        ) : (
          <>
            <ScrollArea className="flex-1 min-h-0 px-5">
              {items.map((item) => (
                <CartItemRow
                  key={`${item.id}-${item.variantId || "default"}`}
                  item={item}
                  compact
                  onUpdateQuantity={(qty) =>
                    changeItemQuantity(item.id, qty, item.variantId)
                  }
                  onRemove={() => removeItem(item.id, item.variantId)}
                  onProductClick={(id) => {
                    onOpenChange(false);
                    onProductClick(id);
                  }}
                />
              ))}
            </ScrollArea>

            <div className="border-t border-border bg-muted/20 p-5 space-y-3">
              <div className="flex items-center justify-between text-sm font-bold text-foreground">
                <span>Subtotal ({summary.totalQuantity} items)</span>
                <span>{formatPrice(summary.subtotal)}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    onOpenChange(false);
                    onViewFullCart();
                  }}
                  className="rounded-xl font-semibold"
                >
                  View Cart
                </Button>
                <Button
                  type="button"
                  onClick={() => {
                    onOpenChange(false);
                    onProceedToCheckout();
                  }}
                  className="rounded-xl font-bold"
                >
                  Checkout
                </Button>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
};
