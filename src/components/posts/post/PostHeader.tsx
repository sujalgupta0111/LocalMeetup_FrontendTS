import React from "react";
import { MoreHorizontal } from "lucide-react";
import { SocialUserAvatar, VerifiedBadge } from "@/components/shared/social";
import { Button } from "@/components/ui/button";
import type { PostAuthor } from "@/types/posts";

interface PostHeaderProps {
  author: PostAuthor;
  location?: string;
  createdAt: string;
  onFollowToggle?: () => void;
  onMoreClick?: () => void;
}

export const PostHeader: React.FC<PostHeaderProps> = ({
  author,
  location,
  createdAt,
  onFollowToggle,
  onMoreClick,
}) => {
  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const diff = Math.floor((Date.now() - date.getTime()) / 1000);
      if (diff < 60) return "just now";
      if (diff < 3600) return `${Math.floor(diff / 60)}m`;
      if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
      return `${Math.floor(diff / 86400)}d`;
    } catch {
      return "";
    }
  };

  return (
    <div className="flex items-center justify-between px-4 py-3">
      {/* Author info */}
      <div className="flex items-center gap-3 min-w-0">
        <SocialUserAvatar
          avatarUrl={author.avatarUrl}
          username={author.username}
          name={author.displayName}
          hasStory={true}
          size="default"
        />

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-1.5">
            <span className="font-bold text-sm text-foreground truncate cursor-pointer hover:underline">
              {author.username}
            </span>
            {author.isVerified && <VerifiedBadge size="sm" />}
            <span className="text-muted-foreground text-xs">•</span>
            <span className="text-xs text-muted-foreground">
              {formatTime(createdAt)}
            </span>
          </div>

          {location && (
            <span className="text-[11px] text-muted-foreground truncate leading-tight">
              {location}
            </span>
          )}
        </div>
      </div>

      {/* Right controls: follow button + more options */}
      <div className="flex items-center gap-2">
        {onFollowToggle && !author.isFollowing && (
          <Button
            type="button"
            size="xs"
            variant="ghost"
            onClick={onFollowToggle}
            className="text-xs font-semibold text-primary hover:text-primary/80 hover:bg-primary/5"
          >
            Follow
          </Button>
        )}

        {onMoreClick && (
          <button
            type="button"
            onClick={onMoreClick}
            className="text-muted-foreground hover:text-foreground p-1 transition-colors"
            aria-label="More post options"
          >
            <MoreHorizontal className="size-5" />
          </button>
        )}
      </div>
    </div>
  );
};

