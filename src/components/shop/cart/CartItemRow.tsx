import React from "react";
import { Minus, Plus, Trash2 } from "lucide-react";
import { formatPrice } from "@/utils/shop/pricing";
import type { ShopCartItem } from "@/types/shop";

interface CartItemRowProps {
  item: ShopCartItem;
  compact?: boolean;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
  onProductClick?: (productId: string) => void;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({
  item,
  compact = false,
  onUpdateQuantity,
  onRemove,
  onProductClick,
}) => {
  const itemSubtotal = item.price * item.quantity;

  return (
    <div className="flex gap-3 py-3.5 border-b border-border/50 last:border-b-0">
      {/* Thumbnail */}
      <div
        onClick={() => onProductClick?.(item.id)}
        className={`shrink-0 overflow-hidden rounded-xl border border-border bg-muted cursor-pointer ${
          compact ? "size-16" : "size-20 sm:size-24"
        }`}
      >
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            className="size-full object-cover"
          />
        ) : (
          <div className="flex size-full items-center justify-center text-xs text-muted-foreground">
            No Img
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 min-w-0 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            {item.brand && (
              <span className="text-[10px] font-bold uppercase tracking-wider text-primary block">
                {item.brand}
              </span>
            )}
            <h4
              onClick={() => onProductClick?.(item.id)}
              className="text-sm font-bold text-foreground line-clamp-1 cursor-pointer hover:text-primary"
            >
              {item.name}
            </h4>
            {item.variantLabel && (
              <p className="text-xs text-muted-foreground mt-0.5">
                Option: {item.variantLabel}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onRemove}
            aria-label={`Remove ${item.name}`}
            className="p-1 text-muted-foreground hover:text-destructive transition-colors"
          >
            <Trash2 className="size-4" />
          </button>
        </div>

        {/* Quantity & Price Row */}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center rounded-lg border border-border bg-muted/30">
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.quantity - 1)}
              aria-label="Decrease quantity"
              className="p-1.5 text-foreground hover:bg-muted rounded-l-lg"
            >
              <Minus className="size-3" />
            </button>
            <span className="w-7 text-center text-xs font-bold text-foreground">
              {item.quantity}
            </span>
            <button
              type="button"
              onClick={() => onUpdateQuantity(item.quantity + 1)}
              disabled={item.maxStock !== undefined && item.quantity >= item.maxStock}
              aria-label="Increase quantity"
              className="p-1.5 text-foreground hover:bg-muted disabled:opacity-40 rounded-r-lg"
            >
              <Plus className="size-3" />
            </button>
          </div>

          <div className="text-right">
            <span className="text-sm font-bold text-foreground">
              {formatPrice(itemSubtotal)}
            </span>
            {item.quantity > 1 && (
              <span className="block text-[10px] text-muted-foreground">
                {formatPrice(item.price)} each
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
