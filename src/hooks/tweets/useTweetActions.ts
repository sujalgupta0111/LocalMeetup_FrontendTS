import { useCallback } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store/store";
import { tweetsApi } from "@/api/tweets";
import {
  optimisticToggleLike,
  revertToggleLike,
  optimisticToggleRepost,
  revertToggleRepost,
  optimisticToggleBookmark,
  revertToggleBookmark,
  optimisticToggleFollow,
  openThreadModal,
  openShareModal,
  openMoreOptions,
} from "@/store/slices/tweetsSlice";
import { notification } from "@/utils/notificationUtils";
import type { Tweet } from "@/types/tweets";

export const useTweetActions = () => {
  const dispatch = useDispatch<AppDispatch>();

  const toggleLike = useCallback(
    async (tweet: Tweet) => {
      dispatch(optimisticToggleLike(tweet.id));

      try {
        await tweetsApi.likeTweet(tweet.id);
      } catch (err) {
        console.error("Failed to like tweet:", err);
        dispatch(
          revertToggleLike({
            tweetId: tweet.id,
            isLiked: Boolean(tweet.isLiked),
            likesCount: tweet.likesCount,
          })
        );
        notification.error("Failed to update like status");
      }
    },
    [dispatch]
  );

  const toggleRepost = useCallback(
    async (tweet: Tweet) => {
      const willBeReposted = !tweet.isReposted;
      dispatch(optimisticToggleRepost(tweet.id));

      try {
        await tweetsApi.repostTweet(tweet.id);
        if (willBeReposted) {
          notification.success("Reposted to your timeline");
        }
      } catch (err) {
        console.error("Failed to repost tweet:", err);
        dispatch(
          revertToggleRepost({
            tweetId: tweet.id,
            isReposted: Boolean(tweet.isReposted),
            repostsCount: tweet.repostsCount,
          })
        );
        notification.error("Failed to update repost");
      }
    },
    [dispatch]
  );

  const toggleBookmark = useCallback(
    async (tweet: Tweet) => {
      const willBeBookmarked = !tweet.isBookmarked;
      dispatch(optimisticToggleBookmark(tweet.id));

      try {
        await tweetsApi.bookmarkTweet(tweet.id);
        if (willBeBookmarked) {
          notification.success("Added to your Bookmarks");
        }
      } catch (err) {
        console.error("Failed to bookmark tweet:", err);
        dispatch(
          revertToggleBookmark({
            tweetId: tweet.id,
            isBookmarked: Boolean(tweet.isBookmarked),
            bookmarksCount: tweet.bookmarksCount || 0,
          })
        );
        notification.error("Failed to update bookmark");
      }
    },
    [dispatch]
  );

  const toggleFollow = useCallback(
    async (authorId: string) => {
      dispatch(optimisticToggleFollow(authorId));

      try {
        const res = await tweetsApi.followAuthor(authorId);
        if (res.isFollowing) {
          notification.success("User followed");
        }
      } catch (err) {
        console.error("Failed to follow user:", err);
        dispatch(optimisticToggleFollow(authorId));
        notification.error("Failed to update follow status");
      }
    },
    [dispatch]
  );

  const shareTweet = useCallback(
    async (tweet: Tweet) => {
      const shareUrl = `${window.location.origin}/dashboard/tweets?tweetId=${tweet.id}`;
      if (typeof navigator !== "undefined" && navigator.share) {
        try {
          await navigator.share({
            title: `${tweet.author.displayName} on Hitter`,
            text: tweet.text,
            url: shareUrl,
          });
          return;
        } catch (err: unknown) {
          if ((err as Error)?.name === "AbortError") return;
        }
      }

      dispatch(openShareModal(tweet));
    },
    [dispatch]
  );

  const copyTweetLink = useCallback(async (tweetId: string) => {
    const shareUrl = `${window.location.origin}/dashboard/tweets?tweetId=${tweetId}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      notification.success("Tweet link copied to clipboard!");
    } catch {
      notification.error("Failed to copy link");
    }
  }, []);

  const openThread = useCallback(
    (tweetId: string) => {
      dispatch(openThreadModal(tweetId));
    },
    [dispatch]
  );

  const showMoreOptions = useCallback(
    (tweet: Tweet) => {
      dispatch(openMoreOptions(tweet));
    },
    [dispatch]
  );

  return {
    toggleLike,
    toggleRepost,
    toggleBookmark,
    toggleFollow,
    shareTweet,
    copyTweetLink,
    openThread,
    showMoreOptions,
  };
};

