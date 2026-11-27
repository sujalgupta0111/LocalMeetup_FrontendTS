import React from "react";
import { useTweetsFeed } from "@/hooks/tweets";
import {
  TweetsHeader,
  TweetsTimeline,
  TweetThreadModal,
  TweetShareModal,
  TweetMoreOptionsModal,
} from "@/components/tweets";

export const TweetPage: React.FC = () => {
  const {
    tweets,
    feedFilter,
    isLoading,
    isFetchingMore,
    hasMore,
    changeFilter,
    fetchMore,
    refreshTweets,
  } = useTweetsFeed();

  return (
    <div className="flex h-full w-full flex-1 flex-col overflow-y-auto bg-background text-foreground scroll-smooth">
      {/* Sticky Top Header */}
      <TweetsHeader
        currentFilter={feedFilter}
        onFilterChange={changeFilter}
      />

      {/* Main Twitter/X timeline */}
      <main className="flex-1 min-h-0 w-full flex justify-center">
        <TweetsTimeline
          tweets={tweets}
          isLoading={isLoading}
          isFetchingMore={isFetchingMore}
          hasMore={hasMore}
          onLoadMore={fetchMore}
          onRefresh={refreshTweets}
        />
      </main>

      {/* Modals */}
      <TweetThreadModal />
      <TweetShareModal />
      <TweetMoreOptionsModal />
    </div>
  );
};

export default TweetPage;

