import React from "react";
import { MessageCircle } from "lucide-react";

interface TweetReplyButtonProps {
  repliesCount: number;
  onClick: (e: React.MouseEvent) => void;
}

export const TweetReplyButton: React.FC<TweetReplyButtonProps> = ({
  repliesCount,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center gap-1.5 text-muted-foreground hover:text-sky-500 transition-colors"
      aria-label="Reply to tweet"
    >
      <div className="p-2 rounded-full group-hover:bg-sky-500/10 transition-colors">
        <MessageCircle className="size-4.5" />
      </div>
      {repliesCount > 0 && (
        <span className="text-xs font-normal group-hover:text-sky-500">
          {repliesCount}
        </span>
      )}
    </button>
  );
};

