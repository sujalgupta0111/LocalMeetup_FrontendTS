import React from "react";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

interface TweetBookmarkButtonProps {
  isBookmarked?: boolean;
  onClick: (e: React.MouseEvent) => void;
}

export const TweetBookmarkButton: React.FC<TweetBookmarkButtonProps> = ({
  isBookmarked = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex items-center gap-1.5 transition-colors",
        isBookmarked
          ? "text-primary"
          : "text-muted-foreground hover:text-primary"
      )}
      aria-label={isBookmarked ? "Remove bookmark" : "Bookmark tweet"}
    >
      <div className="p-2 rounded-full group-hover:bg-primary/10 transition-colors">
        <Bookmark
          className={cn(
            "size-4.5 transition-transform duration-200",
            isBookmarked && "fill-primary text-primary"
          )}
        />
      </div>
    </button>
  );
};

