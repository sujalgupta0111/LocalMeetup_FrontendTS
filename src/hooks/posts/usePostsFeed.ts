import { useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { postsApi } from "@/api/posts";
import {
  setLoading,
  setFetchingMore,
  setError,
  setPostsData,
  appendPostsData,
  setFeedFilter,
} from "@/store/slices/postsSlice";
import type { PostsFeedFilter } from "@/types/posts";

export const usePostsFeed = () => {
  const dispatch = useDispatch<AppDispatch>();
  const {
    posts,
    feedFilter,
    isLoading,
    isFetchingMore,
    hasMore,
    nextCursor,
    error,
  } = useSelector((state: RootState) => state.posts);

  const fetchPosts = useCallback(
    async (filter: PostsFeedFilter = feedFilter) => {
      try {
        dispatch(setLoading(true));
        const res = await postsApi.getPosts(filter, null, 5);
        dispatch(setPostsData(res));
      } catch (err: unknown) {
        const msg =
          err instanceof Error ? err.message : "Failed to load posts feed";
        dispatch(setError(msg));
      }
    },
    [dispatch, feedFilter]
  );

  const fetchMore = useCallback(async () => {
    if (isFetchingMore || !hasMore || !nextCursor) return;

    try {
      dispatch(setFetchingMore(true));
      const res = await postsApi.getPosts(feedFilter, nextCursor, 5);
      dispatch(appendPostsData(res));
    } catch (err: unknown) {
      console.error("Error fetching more posts:", err);
      dispatch(setFetchingMore(false));
    }
  }, [dispatch, isFetchingMore, hasMore, nextCursor, feedFilter]);

  const changeFilter = useCallback(
    (newFilter: PostsFeedFilter) => {
      if (newFilter === feedFilter) return;
      dispatch(setFeedFilter(newFilter));
      fetchPosts(newFilter);
    },
    [dispatch, feedFilter, fetchPosts]
  );

  useEffect(() => {
    if (posts.length === 0 && !isLoading && !error) {
      fetchPosts();
    }
  }, [fetchPosts, posts.length, isLoading, error]);

  return {
    posts,
    feedFilter,
    isLoading,
    isFetchingMore,
    hasMore,
    error,
    refreshPosts: () => fetchPosts(feedFilter),
    fetchMore,
    changeFilter,
  };
};

