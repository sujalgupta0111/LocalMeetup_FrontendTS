import React from "react";
import { MoreHorizontal } from "lucide-react";
import { SocialUserAvatar, VerifiedBadge } from "@/components/shared/social";
import { TweetContent } from "./TweetContent";
import { TweetMediaGrid } from "./TweetMediaGrid";
import { TweetActionBar } from "../actions/TweetActionBar";
import type { Tweet } from "@/types/tweets";

interface TweetCardProps {
  tweet: Tweet;
  onLikeToggle: () => void;
  onRepostToggle: () => void;
  onBookmarkToggle: () => void;
  onReplyClick: () => void;
  onShareClick: () => void;
  onMoreClick?: () => void;
  onMediaClick?: (url: string) => void;
}

export const TweetCard: React.FC<TweetCardProps> = ({
  tweet,
  onLikeToggle,
  onRepostToggle,
  onBookmarkToggle,
  onReplyClick,
  onShareClick,
  onMoreClick,
  onMediaClick,
}) => {
  const formatTime = (isoString: string) => {
    try {
      const diff = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
      if (diff < 60) return "just now";
      if (diff < 3600) return `${Math.floor(diff / 60)}m`;
      if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
      return `${Math.floor(diff / 86400)}d`;
    } catch {
      return "";
    }
  };

  return (
    <article
      onClick={onReplyClick}
      className="flex gap-3 px-4 py-3.5 border-b border-border/50 hover:bg-muted/20 transition-colors cursor-pointer select-none"
    >
      {/* Left Column: Author Avatar */}
      <div className="shrink-0 pt-0.5">
        <SocialUserAvatar
          avatarUrl={tweet.author.avatarUrl}
          username={tweet.author.username}
          name={tweet.author.displayName}
          size="default"
          onClick={() => {}}
        />
      </div>

      {/* Right Column: Tweet Body */}
      <div className="flex-1 min-w-0">
        {/* Header row */}
        <div className="flex items-center justify-between mb-1">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="font-bold text-sm text-foreground truncate hover:underline">
              {tweet.author.displayName}
            </span>
            {tweet.author.isVerified && <VerifiedBadge size="sm" />}
            <span className="text-muted-foreground text-xs truncate">
              {tweet.author.handle}
            </span>
            <span className="text-muted-foreground text-xs">•</span>
            <span className="text-muted-foreground text-xs shrink-0">
              {formatTime(tweet.createdAt)}
            </span>
          </div>

          {onMoreClick && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onMoreClick();
              }}
              className="text-muted-foreground hover:text-foreground p-1 rounded-full hover:bg-muted transition-colors -mr-1"
              aria-label="More tweet options"
            >
              <MoreHorizontal className="size-4" />
            </button>
          )}
        </div>

        {/* Text */}
        <TweetContent text={tweet.text} />

        {/* Media Attachments */}
        <TweetMediaGrid
          media={tweet.media}
          onMediaClick={onMediaClick}
        />

        {/* Action bar */}
        <div className="mt-1">
          <TweetActionBar
            tweet={tweet}
            onReplyClick={(e) => {
              e.stopPropagation();
              onReplyClick();
            }}
            onRepostToggle={(e) => {
              e.stopPropagation();
              onRepostToggle();
            }}
            onLikeToggle={(e) => {
              e.stopPropagation();
              onLikeToggle();
            }}
            onBookmarkToggle={(e) => {
              e.stopPropagation();
              onBookmarkToggle();
            }}
            onShareClick={(e) => {
              e.stopPropagation();
              onShareClick();
            }}
          />
        </div>
      </div>
    </article>
  );
};

