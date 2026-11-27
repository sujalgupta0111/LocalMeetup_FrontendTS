import { useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { postsApi } from "@/api/posts";
import {
  incrementCommentCount,
  decrementCommentCount,
} from "@/store/slices/postsSlice";
import { notification } from "@/utils/notificationUtils";
import type { PostComment } from "@/types/posts";

export const usePostComments = (postId: string | null) => {
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector((state: RootState) => state.auth.user);

  const [comments, setComments] = useState<PostComment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchComments = useCallback(async () => {
    if (!postId) {
      setComments([]);
      return;
    }

    try {
      setIsLoading(true);
      setError(null);
      const data = await postsApi.getComments(postId);
      setComments(data);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Failed to load post comments";
      setError(msg);
    } finally {
      setIsLoading(false);
    }
  }, [postId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const addComment = useCallback(
    async (content: string, replyToId?: string) => {
      if (!postId || !content.trim()) return;

      try {
        setIsSubmitting(true);
        const newComment = await postsApi.addComment(
          { postId, content, replyToId },
          currentUser
            ? {
                id: currentUser.id,
                username: currentUser.username,
                displayName: currentUser.firstName || currentUser.username,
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

        dispatch(incrementCommentCount(postId));
        notification.success("Comment posted");
      } catch (err) {
        console.error("Failed to add comment:", err);
        notification.error("Failed to post comment");
      } finally {
        setIsSubmitting(false);
      }
    },
    [postId, currentUser, dispatch]
  );

  const deleteComment = useCallback(
    async (commentId: string) => {
      if (!postId) return;

      const previous = [...comments];
      setComments((prev) => prev.filter((c) => c.id !== commentId));
      dispatch(decrementCommentCount(postId));

      try {
        await postsApi.deleteComment(postId, commentId);
        notification.success("Comment deleted");
      } catch (err) {
        console.error("Failed to delete comment:", err);
        setComments(previous);
        dispatch(incrementCommentCount(postId));
        notification.error("Failed to delete comment");
      }
    },
    [postId, comments, dispatch]
  );

  return {
    comments,
    isLoading,
    isSubmitting,
    error,
    addComment,
    deleteComment,
    refreshComments: fetchComments,
  };
};

