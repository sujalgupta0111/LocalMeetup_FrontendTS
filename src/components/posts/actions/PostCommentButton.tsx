import React from "react";
import { MessageCircle } from "lucide-react";

interface PostCommentButtonProps {
  commentsCount: number;
  onClick: () => void;
  showCount?: boolean;
}

export const PostCommentButton: React.FC<PostCommentButtonProps> = ({
  commentsCount,
  onClick,
  showCount = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-1.5 text-foreground hover:text-primary transition-colors p-1"
      aria-label="View comments"
    >
      <MessageCircle className="size-6 transition-transform duration-200 group-hover:scale-110 active:scale-95" />
      {showCount && (
        <span className="text-xs font-semibold text-foreground">
          {commentsCount}
        </span>
      )}
    </button>
  );
};

