import React from "react";
import { Heart } from "lucide-react";
import { cn } from "@/lib/utils";

interface TweetLikeButtonProps {
  likesCount: number;
  isLiked?: boolean;
  onClick: (e: React.MouseEvent) => void;
}

export const TweetLikeButton: React.FC<TweetLikeButtonProps> = ({
  likesCount,
  isLiked = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex items-center gap-1.5 transition-colors",
        isLiked ? "text-rose-500" : "text-muted-foreground hover:text-rose-500"
      )}
      aria-label={isLiked ? "Unlike tweet" : "Like tweet"}
    >
      <div className="p-2 rounded-full group-hover:bg-rose-500/10 transition-colors">
        <Heart
          className={cn(
            "size-4.5 transition-transform duration-200 active:scale-125",
            isLiked && "fill-rose-500 text-rose-500"
          )}
        />
      </div>
      {likesCount > 0 && (
        <span className="text-xs font-normal">{likesCount}</span>
      )}
    </button>
  );
};

