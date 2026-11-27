import { useCallback } from "react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store/store";
import { viberApi } from "@/api/viber";
import {
  optimisticToggleLike,
  revertToggleLike,
  optimisticToggleSave,
  revertToggleSave,
  optimisticToggleFollow,
  revertToggleFollow,
  incrementShareCount,
  openCommentsDrawer,
  openShareModal,
  openMoreOptions,
} from "@/store/slices/viberSlice";
import { notification } from "@/utils/notificationUtils";
import type { ViberReel } from "@/types/viber";

export const useReelActions = () => {
  const dispatch = useDispatch<AppDispatch>();

  const toggleLike = useCallback(
    async (reel: ViberReel) => {
      // Optimistic Redux state update
      dispatch(optimisticToggleLike(reel.id));

      try {
        await viberApi.likeReel(reel.id);
      } catch (err) {
        console.error("Failed to like reel:", err);
        // Rollback
        dispatch(
          revertToggleLike({
            reelId: reel.id,
            isLiked: Boolean(reel.isLiked),
            likesCount: reel.likesCount,
          })
        );
        notification.error("Failed to update like status");
      }
    },
    [dispatch]
  );

  const toggleSave = useCallback(
    async (reel: ViberReel) => {
      const willBeSaved = !reel.isSaved;
      dispatch(optimisticToggleSave(reel.id));

      try {
        await viberApi.saveReel(reel.id);
        if (willBeSaved) {
          notification.success("Reel saved to your collection");
        }
      } catch (err) {
        console.error("Failed to save reel:", err);
        dispatch(
          revertToggleSave({
            reelId: reel.id,
            isSaved: Boolean(reel.isSaved),
            savesCount: reel.savesCount,
          })
        );
        notification.error("Failed to update saved status");
      }
    },
    [dispatch]
  );

  const toggleFollow = useCallback(
    async (creatorId: string, currentFollowing = false) => {
      dispatch(optimisticToggleFollow(creatorId));

      try {
        const res = await viberApi.followCreator(creatorId);
        if (res.isFollowing) {
          notification.success("Creator followed");
        }
      } catch (err) {
        console.error("Failed to follow creator:", err);
        dispatch(
          revertToggleFollow({
            creatorId,
            isFollowing: currentFollowing,
            followerCount: 0,
          })
        );
        notification.error("Failed to update follow status");
      }
    },
    [dispatch]
  );

  const shareReel = useCallback(
    async (reel: ViberReel) => {
      dispatch(incrementShareCount(reel.id));

      // Attempt native Web Share API on mobile / supported browsers
      const shareUrl = `${window.location.origin}/dashboard/viber?reelId=${reel.id}`;
      if (navigator.share) {
        try {
          await navigator.share({
            title: `${reel.creator.displayName} on Viber`,
            text: reel.caption.slice(0, 80) + "...",
            url: shareUrl,
          });
          viberApi.shareReel(reel.id).catch(() => {});
          return;
        } catch (err: unknown) {
          // If aborted by user, do nothing; otherwise open modal
          if ((err as Error)?.name === "AbortError") return;
        }
      }

      // Fallback: Open Viber Share Modal
      dispatch(openShareModal(reel));
    },
    [dispatch]
  );

  const copyReelLink = useCallback(
    async (reelId: string) => {
      const shareUrl = `${window.location.origin}/dashboard/viber?reelId=${reelId}`;
      try {
        await navigator.clipboard.writeText(shareUrl);
        notification.success("Link copied to clipboard!");
        viberApi.shareReel(reelId).catch(() => {});
      } catch {
        notification.error("Failed to copy link");
      }
    },
    []
  );

  const showComments = useCallback(
    (reelId: string) => {
      dispatch(openCommentsDrawer(reelId));
    },
    [dispatch]
  );

  const showMoreOptions = useCallback(
    (reel: ViberReel) => {
      dispatch(openMoreOptions(reel));
    },
    [dispatch]
  );

  return {
    toggleLike,
    toggleSave,
    toggleFollow,
    shareReel,
    copyReelLink,
    showComments,
    showMoreOptions,
  };
};

