import React from "react";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface VerifiedBadgeProps {
  size?: "sm" | "default" | "lg";
  className?: string;
}

export const VerifiedBadge: React.FC<VerifiedBadgeProps> = ({
  size = "default",
  className,
}) => {
  const sizeClasses = {
    sm: "size-3.5",
    default: "size-4",
    lg: "size-5",
  };

  return (
    <CheckCircle2
      className={cn(
        "fill-sky-500 text-background shrink-0 inline-block",
        sizeClasses[size],
        className
      )}
      aria-label="Verified account"
    />
  );
};

