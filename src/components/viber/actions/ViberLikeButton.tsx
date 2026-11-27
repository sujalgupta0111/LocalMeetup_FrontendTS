import React from "react";
import { Heart } from "lucide-react";
import { ViberIconButton } from "../shared/ViberIconButton";
import { cn } from "@/lib/utils";

interface ViberLikeButtonProps {
  isLiked?: boolean;
  likesCount: number;
  onToggle: () => void;
}

export const ViberLikeButton: React.FC<ViberLikeButtonProps> = ({
  isLiked = false,
  likesCount,
  onToggle,
}) => {
  return (
    <ViberIconButton
      icon={
        <Heart
          className={cn(
            "size-6 transition-all duration-200",
            isLiked
              ? "fill-rose-500 text-rose-500 scale-110"
              : "text-white group-hover:scale-110"
          )}
        />
      }
      label={likesCount}
      tooltip={isLiked ? "Unlike" : "Like"}
      isActive={isLiked}
      activeColor="text-rose-500"
      onClick={onToggle}
      aria-label={isLiked ? "Unlike reel" : "Like reel"}
    />
  );
};

