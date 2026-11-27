import { useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { viberApi } from "@/api/viber";
import {
  setLoading,
  setFetchingMore,
  setError,
  setFeedData,
  appendFeedData,
  setFeedFilter,
} from "@/store/slices/viberSlice";
import type { ViberFeedFilter } from "@/types/viber";

export const useViberFeed = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    reels,
    activeIndex,
    activeReelId,
    feedFilter,
    isLoading,
    isFetchingMore,
    hasMore,
    nextCursor,
    error,
  } = useSelector((state: RootState) => state.viber);

  const fetchFeed = useCallback(
    async (filter: ViberFeedFilter = feedFilter) => {
      try {
        dispatch(setLoading(true));
        const res = await viberApi.getFeed(filter, null, 5);
        dispatch(setFeedData(res));
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Failed to load Viber feed";
        dispatch(setError(message));
      }
    },
    [dispatch, feedFilter]
  );

  const fetchMore = useCallback(async () => {
    if (isFetchingMore || !hasMore || !nextCursor) return;

    try {
      dispatch(setFetchingMore(true));
      const res = await viberApi.getFeed(feedFilter, nextCursor, 5);
      dispatch(appendFeedData(res));
    } catch (err: unknown) {
      console.error("Error fetching more reels:", err);
      dispatch(setFetchingMore(false));
    }
  }, [dispatch, isFetchingMore, hasMore, nextCursor, feedFilter]);

  const changeFilter = useCallback(
    (newFilter: ViberFeedFilter) => {
      if (newFilter === feedFilter) return;
      dispatch(setFeedFilter(newFilter));
      fetchFeed(newFilter);
    },
    [dispatch, feedFilter, fetchFeed]
  );

  useEffect(() => {
    if (reels.length === 0 && !isLoading && !error) {
      fetchFeed();
    }
  }, [fetchFeed, reels.length, isLoading, error]);

  return {
    reels,
    activeIndex,
    activeReelId,
    feedFilter,
    isLoading,
    isFetchingMore,
    hasMore,
    error,
    refreshFeed: () => fetchFeed(feedFilter),
    fetchMore,
    changeFilter,
  };
};

