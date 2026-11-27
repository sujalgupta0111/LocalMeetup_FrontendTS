import React from "react";
import { cn } from "@/lib/utils";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface ViberIconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  label?: string | number;
  tooltip?: string;
  isActive?: boolean;
  activeColor?: string;
  badgeContent?: React.ReactNode;
}

export const ViberIconButton = React.forwardRef<
  HTMLButtonElement,
  ViberIconButtonProps
>(
  (
    {
      icon,
      label,
      tooltip,
      isActive = false,
      activeColor = "text-rose-500",
      className,
      badgeContent,
      ...props
    },
    ref
  ) => {
    const formatCount = (count?: string | number): string => {
      if (count === undefined || count === null) return "";
      if (typeof count === "string") return count;
      if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
      if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
      return count.toString();
    };

    const buttonElement = (
      <button
        ref={ref}
        type="button"
        className={cn(
          "group relative flex flex-col items-center justify-center gap-1 focus:outline-none transition-transform duration-150 active:scale-90",
          className
        )}
        {...props}
      >
        <div
          className={cn(
            "relative flex size-12 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md border border-white/10 shadow-lg transition-colors group-hover:bg-black/60",
            isActive && activeColor
          )}
        >
          {icon}
          {badgeContent}
        </div>
        {label !== undefined && (
          <span className="text-xs font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] select-none">
            {formatCount(label)}
          </span>
        )}
      </button>
    );

    if (tooltip) {
      return (
        <Tooltip>
          <TooltipTrigger render={buttonElement} />
          <TooltipContent side="left" className="text-xs bg-slate-900 text-white border-white/10">
            {tooltip}
          </TooltipContent>
        </Tooltip>
      );
    }

    return buttonElement;
  }
);

ViberIconButton.displayName = "ViberIconButton";
