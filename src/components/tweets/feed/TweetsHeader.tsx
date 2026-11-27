import React from "react";
import { cn } from "@/lib/utils";
import type { TweetsFeedFilter } from "@/types/tweets";

interface TweetsHeaderProps {
  currentFilter: TweetsFeedFilter;
  onFilterChange: (filter: TweetsFeedFilter) => void;
  className?: string;
}

export const TweetsHeader: React.FC<TweetsHeaderProps> = ({
  currentFilter,
  onFilterChange,
  className,
}) => {
  return (
    <header
      className={cn(
        "sticky top-0 z-20 flex w-full border-b border-border/60 bg-background/85 backdrop-blur-md select-none",
        className
      )}
    >
      <button
        type="button"
        onClick={() => onFilterChange("for-you")}
        className={cn(
          "flex-1 py-3.5 text-center text-sm font-bold transition-colors relative hover:bg-muted/40",
          currentFilter === "for-you"
            ? "text-foreground"
            : "text-muted-foreground"
        )}
      >
        <span className="relative">
          For you
          {currentFilter === "for-you" && (
            <span className="absolute -bottom-3.5 inset-x-0 h-1 bg-primary rounded-full" />
          )}
        </span>
      </button>

      <button
        type="button"
        onClick={() => onFilterChange("following")}
        className={cn(
          "flex-1 py-3.5 text-center text-sm font-bold transition-colors relative hover:bg-muted/40",
          currentFilter === "following"
            ? "text-foreground"
            : "text-muted-foreground"
        )}
      >
        <span className="relative">
          Following
          {currentFilter === "following" && (
            <span className="absolute -bottom-3.5 inset-x-0 h-1 bg-primary rounded-full" />
          )}
        </span>
      </button>
    </header>
  );
};

