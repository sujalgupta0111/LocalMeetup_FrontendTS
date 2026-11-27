import { useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { tweetsApi } from "@/api/tweets";
import { addNewTweet } from "@/store/slices/tweetsSlice";
import { notification } from "@/utils/notificationUtils";
import type { CreateTweetPayload } from "@/types/tweets";

const MAX_CHARS = 280;

export const useTweetComposer = () => {
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector((state: RootState) => state.auth.user);

  const [text, setText] = useState("");
  const [mediaUrls, setMediaUrls] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const charCount = text.length;
  const remainingChars = MAX_CHARS - charCount;
  const isOverLimit = remainingChars < 0;
  const percentComplete = Math.min(100, (charCount / MAX_CHARS) * 100);

  const addMediaUrl = useCallback((url: string) => {
    if (url.trim()) {
      setMediaUrls((prev) => [...prev, url.trim()]);
    }
  }, []);

  const removeMediaUrl = useCallback((index: number) => {
    setMediaUrls((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const submitTweet = useCallback(async (): Promise<boolean> => {
    if (!text.trim() && mediaUrls.length === 0) {
      notification.error("What's happening? Write something first!");
      return false;
    }

    if (isOverLimit) {
      notification.error("Tweet exceeds the character limit!");
      return false;
    }

    try {
      setIsSubmitting(true);
      const payload: CreateTweetPayload = {
        text: text.trim(),
        mediaUrls: mediaUrls.length > 0 ? mediaUrls : undefined,
      };

      const newTweet = await tweetsApi.createTweet(
        payload,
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

      dispatch(addNewTweet(newTweet));
      setText("");
      setMediaUrls([]);
      notification.success("Your post was sent!");
      return true;
    } catch (err) {
      console.error("Failed to post tweet:", err);
      notification.error("Failed to post tweet");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  }, [text, mediaUrls, isOverLimit, currentUser, dispatch]);

  return {
    text,
    setText,
    mediaUrls,
    addMediaUrl,
    removeMediaUrl,
    charCount,
    remainingChars,
    isOverLimit,
    percentComplete,
    isSubmitting,
    submitTweet,
    maxChars: MAX_CHARS,
  };
};

