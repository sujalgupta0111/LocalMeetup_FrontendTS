import { useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { tweetsApi } from "@/api/tweets";
import {
  setLoading,
  setFetchingMore,
  setError,
  setTweetsData,
  appendTweetsData,
  setFeedFilter,
} from "@/store/slices/tweetsSlice";
import type { TweetsFeedFilter } from "@/types/tweets";

export const useTweetsFeed = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    tweets,
    feedFilter,
    isLoading,
    isFetchingMore,
    hasMore,
    nextCursor,
    error,
  } = useSelector((state: RootState) => state.tweets);

  const fetchTweets = useCallback(
    async (filter: TweetsFeedFilter = feedFilter) => {
      try {
        dispatch(setLoading(true));
        const res = await tweetsApi.getTweets(filter, null, 10);
        dispatch(setTweetsData(res));
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Failed to load tweets timeline";
        dispatch(setError(msg));
      }
    },
    [dispatch, feedFilter]
  );

  const fetchMore = useCallback(async () => {
    if (isFetchingMore || !hasMore || !nextCursor) return;

    try {
      dispatch(setFetchingMore(true));
      const res = await tweetsApi.getTweets(feedFilter, nextCursor, 10);
      dispatch(appendTweetsData(res));
    } catch (err: unknown) {
      console.error("Error fetching more tweets:", err);
      dispatch(setFetchingMore(false));
    }
  }, [dispatch, isFetchingMore, hasMore, nextCursor, feedFilter]);

  const changeFilter = useCallback(
    (newFilter: TweetsFeedFilter) => {
      if (newFilter === feedFilter) return;
      dispatch(setFeedFilter(newFilter));
      fetchTweets(newFilter);
    },
    [dispatch, feedFilter, fetchTweets]
  );

  useEffect(() => {
    if (tweets.length === 0 && !isLoading && !error) {
      fetchTweets();
    }
  }, [fetchTweets, tweets.length, isLoading, error]);

  return {
    tweets,
    feedFilter,
    isLoading,
    isFetchingMore,
    hasMore,
    error,
    refreshTweets: () => fetchTweets(feedFilter),
    fetchMore,
    changeFilter,
  };
};

