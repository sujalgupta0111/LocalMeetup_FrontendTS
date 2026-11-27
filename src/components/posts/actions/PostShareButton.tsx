import React from "react";
import { Send } from "lucide-react";

interface PostShareButtonProps {
  sharesCount?: number;
  onClick: () => void;
  showCount?: boolean;
}

export const PostShareButton: React.FC<PostShareButtonProps> = ({
  sharesCount,
  onClick,
  showCount = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-1.5 text-foreground hover:text-primary transition-colors p-1"
      aria-label="Share post"
    >
      <Send className="size-5.5 -rotate-12 transition-transform duration-200 group-hover:scale-110 active:scale-95" />
      {showCount && sharesCount !== undefined && (
        <span className="text-xs font-semibold text-foreground">
          {sharesCount}
        </span>
      )}
    </button>
  );
};

