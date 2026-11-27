import React from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface PostLikeButtonProps {
  isLiked?: boolean;
  likesCount: number;
  onToggle: () => void;
  showCount?: boolean;
}

export const PostLikeButton: React.FC<PostLikeButtonProps> = ({
  isLiked = false,
  likesCount,
  onToggle,
  showCount = false,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="group flex items-center gap-1.5 text-muted-foreground hover:text-rose-500 transition-colors p-1"
      aria-label={isLiked ? "Unlike post" : "Like post"}
    >
      <Heart
        className={cn(
          "size-6 transition-all duration-200 group-hover:scale-110 active:scale-125",
          isLiked
            ? "fill-rose-500 text-rose-500 scale-105"
            : "text-foreground group-hover:text-rose-500"
        )}
      />
      {showCount && (
        <span className="text-xs font-semibold text-foreground">
          {likesCount}
        </span>
      )}
    </button>
  );
};

