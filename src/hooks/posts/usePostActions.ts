import { useCallback } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store/store";
import { postsApi } from "@/api/posts";
import {
  optimisticToggleLike,
  revertToggleLike,
  optimisticToggleSave,
  revertToggleSave,
  optimisticToggleFollow,
  revertToggleFollow,
  openCommentsDrawer,
  openLightbox,
  openShareModal,
  openMoreOptions,
} from "@/store/slices/postsSlice";
import { notification } from "@/utils/notificationUtils";
import type { Post } from "@/types/posts";

export const usePostActions = () => {
  const dispatch = useDispatch<AppDispatch>();

  const toggleLike = useCallback(
    async (post: Post) => {
      dispatch(optimisticToggleLike(post.id));

      try {
        await postsApi.likePost(post.id);
      } catch (err) {
        console.error("Failed to like post:", err);
        dispatch(
          revertToggleLike({
            postId: post.id,
            isLiked: Boolean(post.isLiked),
            likesCount: post.likesCount,
          })
        );
        notification.error("Failed to update like status");
      }
    },
    [dispatch]
  );

  const toggleSave = useCallback(
    async (post: Post) => {
      const willBeSaved = !post.isSaved;
      dispatch(optimisticToggleSave(post.id));

      try {
        await postsApi.savePost(post.id);
        if (willBeSaved) {
          notification.success("Post saved to bookmarks");
        }
      } catch (err) {
        console.error("Failed to save post:", err);
        dispatch(
          revertToggleSave({
            postId: post.id,
            isSaved: Boolean(post.isSaved),
            savesCount: post.savesCount,
          })
        );
        notification.error("Failed to update save status");
      }
    },
    [dispatch]
  );

  const toggleFollow = useCallback(
    async (authorId: string, currentFollowing = false) => {
      dispatch(optimisticToggleFollow(authorId));

      try {
        const res = await postsApi.followAuthor(authorId);
        if (res.isFollowing) {
          notification.success("Author followed");
        }
      } catch (err) {
        console.error("Failed to follow author:", err);
        dispatch(
          revertToggleFollow({
            authorId,
            isFollowing: currentFollowing,
            followerCount: 0,
          })
        );
        notification.error("Failed to update follow status");
      }
    },
    [dispatch]
  );

  const sharePost = useCallback(
    async (post: Post) => {
      const shareUrl = `${window.location.origin}/dashboard/posts?postId=${post.id}`;
      if (typeof navigator !== "undefined" && navigator.share) {
        try {
          await navigator.share({
            title: `${post.author.displayName} on Hitter`,
            text: post.caption.slice(0, 80),
            url: shareUrl,
          });
          return;
        } catch (err: unknown) {
          if ((err as Error)?.name === "AbortError") return;
        }
      }

      dispatch(openShareModal(post));
    },
    [dispatch]
  );

  const copyPostLink = useCallback(async (postId: string) => {
    const shareUrl = `${window.location.origin}/dashboard/posts?postId=${postId}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      notification.success("Post link copied to clipboard!");
    } catch {
      notification.error("Failed to copy link");
    }
  }, []);

  const showComments = useCallback(
    (postId: string) => {
      dispatch(openCommentsDrawer(postId));
    },
    [dispatch]
  );

  const viewMediaLightbox = useCallback(
    (url: string, name?: string) => {
      dispatch(openLightbox({ url, name }));
    },
    [dispatch]
  );

  const showMoreOptions = useCallback(
    (post: Post) => {
      dispatch(openMoreOptions(post));
    },
    [dispatch]
  );

  return {
    toggleLike,
    toggleSave,
    toggleFollow,
    sharePost,
    copyPostLink,
    showComments,
    viewMediaLightbox,
    showMoreOptions,
  };
};

