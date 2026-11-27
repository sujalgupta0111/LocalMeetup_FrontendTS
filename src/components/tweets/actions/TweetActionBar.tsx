import React from "react";
import { BarChart2 } from "lucide-react";
import { TweetReplyButton } from "./TweetReplyButton";
import { TweetRepostButton } from "./TweetRepostButton";
import { TweetLikeButton } from "./TweetLikeButton";
import { TweetBookmarkButton } from "./TweetBookmarkButton";
import { TweetShareButton } from "./TweetShareButton";
import type { Tweet } from "@/types/tweets";

interface TweetActionBarProps {
  tweet: Tweet;
  onReplyClick: (e: React.MouseEvent) => void;
  onRepostToggle: (e: React.MouseEvent) => void;
  onLikeToggle: (e: React.MouseEvent) => void;
  onBookmarkToggle: (e: React.MouseEvent) => void;
  onShareClick: (e: React.MouseEvent) => void;
}

export const TweetActionBar: React.FC<TweetActionBarProps> = ({
  tweet,
  onReplyClick,
  onRepostToggle,
  onLikeToggle,
  onBookmarkToggle,
  onShareClick,
}) => {
  return (
    <div className="flex items-center justify-between max-w-md pt-2 text-muted-foreground select-none">
      {/* Reply */}
      <TweetReplyButton
        repliesCount={tweet.repliesCount}
        onClick={onReplyClick}
      />

      {/* Repost */}
      <TweetRepostButton
        repostsCount={tweet.repostsCount}
        isReposted={tweet.isReposted}
        onClick={onRepostToggle}
      />

      {/* Like */}
      <TweetLikeButton
        likesCount={tweet.likesCount}
        isLiked={tweet.isLiked}
        onClick={onLikeToggle}
      />

      {/* Views count */}
      {tweet.viewsCount !== undefined && (
        <div className="hidden sm:flex items-center gap-1.5 text-xs text-muted-foreground">
          <BarChart2 className="size-4" />
          <span>
            {tweet.viewsCount >= 1000
              ? `${(tweet.viewsCount / 1000).toFixed(1)}K`
              : tweet.viewsCount}
          </span>
        </div>
      )}

      {/* Bookmark */}
      <TweetBookmarkButton
        isBookmarked={tweet.isBookmarked}
        onClick={onBookmarkToggle}
      />

      {/* Share */}
      <TweetShareButton onClick={onShareClick} />
    </div>
  );
};

