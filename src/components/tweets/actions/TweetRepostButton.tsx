import React from "react";
import { Repeat2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TweetRepostButtonProps {
  repostsCount: number;
  isReposted?: boolean;
  onClick: (e: React.MouseEvent) => void;
}

export const TweetRepostButton: React.FC<TweetRepostButtonProps> = ({
  repostsCount,
  isReposted = false,
  onClick,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex items-center gap-1.5 transition-colors",
        isReposted
          ? "text-emerald-500"
          : "text-muted-foreground hover:text-emerald-500"
      )}
      aria-label={isReposted ? "Undo repost" : "Repost tweet"}
    >
      <div className="p-2 rounded-full group-hover:bg-emerald-500/10 transition-colors">
        <Repeat2
          className={cn(
            "size-4.5 transition-transform duration-200",
            isReposted && "rotate-180"
          )}
        />
      </div>
      {repostsCount > 0 && (
        <span className="text-xs font-normal">{repostsCount}</span>
      )}
    </button>
  );
};

