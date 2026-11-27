import React from "react";
import { useSelector } from "react-redux";
import { ArrowLeft, Package } from "lucide-react";
import type { RootState } from "@/store/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "../common/EmptyState";
import { formatPrice } from "@/utils/shop/pricing";

interface OrdersViewProps {
  onBackToShop: () => void;
  onProductClick: (productId: string) => void;
}

export const OrdersView: React.FC<OrdersViewProps> = ({
  onBackToShop,
  onProductClick,
}) => {
  const orders = useSelector((state: RootState) => state.shopProducts.orders);

  return (
    <div className="space-y-6">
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
        <h1 className="text-2xl font-extrabold text-foreground">My Orders</h1>
      </div>

      {orders.length === 0 ? (
        <EmptyState
          title="No Orders Yet"
          description="Your completed and demo orders will appear here once placed."
          actionLabel="Start Shopping"
          onAction={onBackToShop}
          icon={<Package className="size-8" />}
        />
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.orderId}
              className="rounded-2xl border border-border bg-card p-5 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-foreground">
                      {order.orderId}
                    </span>
                    {order.isDemoOrder && (
                      <Badge className="bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30 text-[10px]">
                        Demo Order
                      </Badge>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Placed on {new Date(order.createdAt).toLocaleString()}
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-base font-extrabold text-foreground">
                    {formatPrice(order.summary.finalPayable)}
                  </span>
                  <p className="text-[11px] font-semibold uppercase text-primary">
                    {order.orderStatus.replace("_", " ")}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-border/40">
                {order.items.map((item) => (
                  <div
                    key={`${item.id}-${item.variantId || "default"}`}
                    onClick={() => onProductClick(item.id)}
                    className="flex items-center justify-between py-2.5 cursor-pointer hover:bg-muted/20 rounded-lg px-1"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.name}
                          className="size-11 rounded-lg object-cover border border-border"
                        />
                      )}
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {item.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Qty: {item.quantity}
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
          ))}
        </div>
      )}
    </div>
  );
};
