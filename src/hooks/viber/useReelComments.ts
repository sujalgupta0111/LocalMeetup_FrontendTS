import { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { viberApi } from "@/api/viber";
import {
  incrementCommentCount,
  decrementCommentCount,
} from "@/store/slices/viberSlice";
import { notification } from "@/utils/notificationUtils";
import type { ViberComment } from "@/types/viber";

export const useReelComments = (reelId: string | null) => {
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector((state: RootState) => state.auth.user);

  const [comments, setComments] = useState<ViberComment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchComments = useCallback(async () => {
    if (!reelId) {
      setComments([]);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const data = await viberApi.getComments(reelId);
      setComments(data);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to load comments";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [reelId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const addComment = useCallback(
    async (content: string, replyToId?: string) => {
      if (!reelId || !content.trim()) return;

      try {
        setIsSubmitting(true);
        const newComment = await viberApi.addComment(
          { reelId, content, replyToId },
          currentUser
            ? {
                id: currentUser.id,
                username: currentUser.username,
                avatarUrl: currentUser.avatarUrl,
              }
            : undefined
        );

        if (replyToId) {
          setComments((prev) =>
            prev.map((c) => {
              if (c.id === replyToId) {
                const replies = c.replies ? [...c.replies] : [];
                replies.push({
                  id: newComment.id,
                  commentId: replyToId,
                  user: newComment.user,
                  content: newComment.content,
                  likesCount: 0,
                  isLiked: false,
                  createdAt: newComment.createdAt,
                });
                return {
                  ...c,
                  replies,
                  repliesCount: (c.repliesCount || 0) + 1,
                };
              }
              return c;
            })
          );
        } else {
          setComments((prev) => [newComment, ...prev]);
        }

        dispatch(incrementCommentCount(reelId));
        notification.success("Comment posted");
      } catch (err: unknown) {
        console.error("Failed to add comment:", err);
        notification.error("Failed to post comment");
      } finally {
        setIsSubmitting(false);
      }
    },
    [reelId, currentUser, dispatch]
  );

  const deleteComment = useCallback(
    async (commentId: string) => {
      if (!reelId) return;

      const previousComments = [...comments];
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      dispatch(decrementCommentCount(reelId));

      try {
        await viberApi.deleteComment(reelId, commentId);
        notification.success("Comment deleted");
      } catch (err) {
        console.error("Failed to delete comment:", err);
        setComments(previousComments);
        dispatch(incrementCommentCount(reelId));
        notification.error("Failed to delete comment");
      }
    },
    [reelId, comments, dispatch]
  );

  const toggleCommentLike = useCallback(
    async (commentId: string) => {
      if (!reelId) return;

      // Optimistic update
      setComments((prev) =>
        prev.map((c) => {
          if (c.id === commentId) {
            const nextLiked = !c.isLiked;
            return {
              ...c,
              isLiked: nextLiked,
              likesCount: c.likesCount + (nextLiked ? 1 : -1),
            };
          }
          return c;
        })
      );

      try {
        await viberApi.likeComment(reelId, commentId);
      } catch (err) {
        console.error("Failed to toggle comment like:", err);
        // Rollback
        setComments((prev) =>
          prev.map((c) => {
            if (c.id === commentId) {
              const prevLiked = !c.isLiked;
              return {
                ...c,
                isLiked: prevLiked,
                likesCount: c.likesCount + (prevLiked ? 1 : -1),
              };
            }
            return c;
          })
        );
      }
    },
    [reelId]
  );

  return {
    comments,
    isLoading,
    isSubmitting,
    error,
    addComment,
    deleteComment,
    toggleCommentLike,
    refreshComments: fetchComments,
  };
};

