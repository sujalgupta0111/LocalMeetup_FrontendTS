import React from "react";
import { useTweetActions } from "@/hooks/tweets";
import { TweetComposer } from "../composer/TweetComposer";
import { TweetCard } from "../tweet/TweetCard";
import { TweetSkeleton } from "../shared/TweetSkeleton";
import { TweetEmptyState } from "../shared/TweetEmptyState";
import { Spinner } from "@/components/ui/spinner";
import type { Tweet } from "@/types/tweets";

interface TweetsTimelineProps {
  tweets: Tweet[];
  isLoading?: boolean;
  isFetchingMore?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onRefresh?: () => void;
}

export const TweetsTimeline: React.FC<TweetsTimelineProps> = ({
  tweets,
  isLoading = false,
  isFetchingMore = false,
  hasMore = false,
  onLoadMore,
  onRefresh,
}) => {
  const {
    toggleLike,
    toggleRepost,
    toggleBookmark,
    openThread,
    shareTweet,
    showMoreOptions,
  } = useTweetActions();

  return (
    <div className="w-full max-w-xl mx-auto border-x border-border/50 min-h-screen">
      {/* Top Tweet Composer */}
      <TweetComposer />

      {/* Loading Skeleton */}
      {isLoading && tweets.length === 0 ? (
        <div>
          {[1, 2, 3, 4, 5].map((i) => (
            <TweetSkeleton key={i} />
          ))}
        </div>
      ) : tweets.length === 0 ? (
        <TweetEmptyState onRefresh={onRefresh} />
      ) : (
        <div className="divide-y divide-border/40">
          {tweets.map((tweet) => (
            <TweetCard
              key={tweet.id}
              tweet={tweet}
              onLikeToggle={() => toggleLike(tweet)}
              onRepostToggle={() => toggleRepost(tweet)}
              onBookmarkToggle={() => toggleBookmark(tweet)}
              onReplyClick={() => openThread(tweet.id)}
              onShareClick={() => shareTweet(tweet)}
              onMoreClick={() => showMoreOptions(tweet)}
            />
          ))}

          {/* Load More trigger */}
          {hasMore && (
            <div className="flex justify-center py-6">
              <button
                type="button"
                onClick={onLoadMore}
                disabled={isFetchingMore}
                className="flex items-center gap-2 px-5 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground rounded-full bg-muted/40 hover:bg-muted transition-colors"
              >
                {isFetchingMore ? (
                  <>
                    <Spinner className="size-4 animate-spin text-primary" />
                    Loading older posts...
                  </>
                ) : (
                  "Show more posts"
                )}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

