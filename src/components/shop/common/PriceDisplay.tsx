import React from "react";
import { formatPrice } from "@/utils/shop/pricing";
import { cn } from "@/lib/utils";

interface PriceDisplayProps {
  price: number;
  originalPrice?: number;
  discountPercentage?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const PriceDisplay: React.FC<PriceDisplayProps> = ({
  price,
  originalPrice,
  discountPercentage,
  size = "md",
  className,
}) => {
  const showDiscount =
    originalPrice !== undefined &&
    originalPrice > price &&
    (discountPercentage ?? 0) > 0;

  const sizeStyles = {
    sm: { current: "text-sm font-bold", old: "text-xs", badge: "text-[11px]" },
    md: { current: "text-base font-bold", old: "text-xs", badge: "text-xs" },
    lg: { current: "text-2xl font-extrabold", old: "text-sm", badge: "text-sm" },
  }[size];

  return (
    <div className={cn("flex flex-wrap items-baseline gap-2", className)}>
      <span className={cn("text-foreground", sizeStyles.current)}>
        {formatPrice(price)}
      </span>
      {showDiscount && (
        <>
          <span
            className={cn(
              "text-muted-foreground line-through",
              sizeStyles.old
            )}
          >
            {formatPrice(originalPrice)}
          </span>
          <span
            className={cn(
              "font-semibold text-emerald-600 dark:text-emerald-400",
              sizeStyles.badge
            )}
          >
            {discountPercentage}% off
          </span>
        </>
      )}
    </div>
  );
};
