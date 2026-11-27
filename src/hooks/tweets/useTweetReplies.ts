import { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { tweetsApi } from "@/api/tweets";
import { incrementRepliesCount } from "@/store/slices/tweetsSlice";
import { notification } from "@/utils/notificationUtils";
import type { TweetReply } from "@/types/tweets";

export const useTweetReplies = (tweetId: string | null) => {
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector((state: RootState) => state.auth.user);

  const [replies, setReplies] = useState<TweetReply[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchReplies = useCallback(async () => {
    if (!tweetId) {
      setReplies([]);
      return;
    }

    try {
      setIsLoading(true);
      const data = await tweetsApi.getReplies(tweetId);
      setReplies(data);
    } catch (err) {
      console.error("Failed to load tweet replies:", err);
    } finally {
      setIsLoading(false);
    }
  }, [tweetId]);

  useEffect(() => {
    fetchReplies();
  }, [fetchReplies]);

  const addReply = useCallback(
    async (text: string): Promise<boolean> => {
      if (!tweetId || !text.trim()) return false;

      try {
        setIsSubmitting(true);
        const newReply = await tweetsApi.addReply(
          { tweetId, text: text.trim() },
          currentUser
            ? {
                id: currentUser.id,
                username: currentUser.username,
                displayName: currentUser.firstName || currentUser.username,
                handle: `@${currentUser.username || "you"}`,
                avatarUrl: currentUser.avatarUrl,
              }
            : undefined
        );

        setReplies((prev) => [...prev, newReply]);
        dispatch(incrementRepliesCount(tweetId));
        notification.success("Reply sent");
        return true;
      } catch (err) {
        console.error("Failed to post reply:", err);
        notification.error("Failed to post reply");
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [tweetId, currentUser, dispatch]
  );

  return {
    replies,
    isLoading,
    isSubmitting,
    addReply,
    refreshReplies: fetchReplies,
  };
};

