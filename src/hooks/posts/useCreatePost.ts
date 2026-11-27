import { useState, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { postsApi } from "@/api/posts";
import { addNewPost, setComposerOpen } from "@/store/slices/postsSlice";
import { notification } from "@/utils/notificationUtils";
import type { CreatePostPayload } from "@/types/posts";

export const useCreatePost = () => {
  const dispatch = useDispatch<AppDispatch>();
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const isComposerOpen = useSelector(
    (state: RootState) => state.posts.composerOpen
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  const openComposerModal = useCallback(() => {
    dispatch(setComposerOpen(true));
  }, [dispatch]);

  const closeComposerModal = useCallback(() => {
    dispatch(setComposerOpen(false));
  }, [dispatch]);

  const publishPost = useCallback(
    async (payload: CreatePostPayload): Promise<boolean> => {
      if (!payload.caption.trim()) {
        notification.error("Please enter a caption for your post");
        return false;
      }

      if (!payload.mediaUrls || payload.mediaUrls.length === 0) {
        notification.error("Please provide at least one image attachment");
        return false;
      }

      try {
        setIsSubmitting(true);
        const newPost = await postsApi.createPost(
          payload,
          currentUser
            ? {
                id: currentUser.id,
                username: currentUser.username,
                displayName: currentUser.firstName || currentUser.username,
                avatarUrl: currentUser.avatarUrl,
              }
            : undefined
        );

        dispatch(addNewPost(newPost));
        dispatch(setComposerOpen(false));
        notification.success("Post published successfully!");
        return true;
      } catch (err) {
        console.error("Failed to publish post:", err);
        notification.error("Failed to publish post");
        return false;
      } finally {
        setIsSubmitting(false);
      }
    },
    [currentUser, dispatch]
  );

  return {
    isComposerOpen,
    isSubmitting,
    openComposerModal,
    closeComposerModal,
    publishPost,
  };
};

