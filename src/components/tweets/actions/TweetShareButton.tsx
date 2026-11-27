import React from "react";
import { Share } from "lucide-react";

interface TweetShareButtonProps {
  onClick: (e: React.MouseEvent) => void;
}

export const TweetShareButton: React.FC<TweetShareButtonProps> = ({ onClick }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group flex items-center text-muted-foreground hover:text-primary transition-colors"
      aria-label="Share tweet"
    >
      <div className="p-2 rounded-full group-hover:bg-primary/10 transition-colors">
        <Share className="size-4.5" />
      </div>
    </button>
  );
};

