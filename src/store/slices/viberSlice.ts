import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  ViberReel,
  ViberFeedFilter,
  ViberFeedResponse,
  ViberLikeResponse,
  ViberSaveResponse,
  ViberFollowResponse,
} from "@/types/viber";

export interface ViberState {
  reels: ViberReel[];
  activeReelId: string | null;
  activeIndex: number;
  feedFilter: ViberFeedFilter;
  isMuted: boolean;
  isPlaying: boolean;
  isLoading: boolean;
  isFetchingMore: boolean;
  hasMore: boolean;
  nextCursor: string | null;
  activeCommentsReelId: string | null;
  shareModalReel: ViberReel | null;
  moreOptionsReel: ViberReel | null;
  error: string | null;
}

const initialState: ViberState = {
  reels: [],
  activeReelId: null,
  activeIndex: 0,
  feedFilter: "for-you",
  isMuted: true, // Start muted for cross-browser autoplay compliance
  isPlaying: true,
  isLoading: false,
  isFetchingMore: false,
  hasMore: true,
  nextCursor: null,
  activeCommentsReelId: null,
  shareModalReel: null,
  moreOptionsReel: null,
  error: null,
};

export const viberSlice = createSlice({
  name: "viber",
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setFetchingMore: (state, action: PayloadAction<boolean>) => {
      state.isFetchingMore = action.payload;
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
      state.isLoading = false;
      state.isFetchingMore = false;
    },

    setFeedFilter: (state, action: PayloadAction<ViberFeedFilter>) => {
      state.feedFilter = action.payload;
      state.reels = [];
      state.activeIndex = 0;
      state.activeReelId = null;
      state.nextCursor = null;
      state.hasMore = true;
    },

    setFeedData: (state, action: PayloadAction<ViberFeedResponse>) => {
      state.reels = action.payload.items;
      state.nextCursor = action.payload.nextCursor ?? null;
      state.hasMore = action.payload.hasMore;
      state.isLoading = false;
      state.error = null;

      if (action.payload.items.length > 0) {
        state.activeIndex = 0;
        state.activeReelId = action.payload.items[0].id;
      }
    },

    appendFeedData: (state, action: PayloadAction<ViberFeedResponse>) => {
      // De-duplicate items by id
      const existingIds = new Set(state.reels.map((r) => r.id));
      const newItems = action.payload.items.filter((r) => !existingIds.has(r.id));

      state.reels.push(...newItems);
      state.nextCursor = action.payload.nextCursor ?? null;
      state.hasMore = action.payload.hasMore;
      state.isFetchingMore = false;
    },

    setActiveIndex: (state, action: PayloadAction<number>) => {
      const index = Math.max(0, Math.min(action.payload, state.reels.length - 1));
      state.activeIndex = index;
      state.activeReelId = state.reels[index]?.id ?? null;
      state.isPlaying = true;
    },

    setActiveReelId: (state, action: PayloadAction<string>) => {
      const index = state.reels.findIndex((r) => r.id === action.payload);
      if (index !== -1) {
        state.activeIndex = index;
        state.activeReelId = action.payload;
        state.isPlaying = true;
      }
    },

    toggleMute: (state) => {
      state.isMuted = !state.isMuted;
    },

    setMuted: (state, action: PayloadAction<boolean>) => {
      state.isMuted = action.payload;
    },

    togglePlayPause: (state) => {
      state.isPlaying = !state.isPlaying;
    },

    setIsPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },

    optimisticToggleLike: (state, action: PayloadAction<string>) => {
      const reel = state.reels.find((r) => r.id === action.payload);
      if (reel) {
        const nextState = !reel.isLiked;
        reel.isLiked = nextState;
        reel.likesCount += nextState ? 1 : -1;
      }
    },

    revertToggleLike: (state, action: PayloadAction<ViberLikeResponse>) => {
      const reel = state.reels.find((r) => r.id === action.payload.reelId);
      if (reel) {
        reel.isLiked = action.payload.isLiked;
        reel.likesCount = action.payload.likesCount;
      }
    },

    optimisticToggleSave: (state, action: PayloadAction<string>) => {
      const reel = state.reels.find((r) => r.id === action.payload);
      if (reel) {
        const nextState = !reel.isSaved;
        reel.isSaved = nextState;
        reel.savesCount += nextState ? 1 : -1;
      }
    },

    revertToggleSave: (state, action: PayloadAction<ViberSaveResponse>) => {
      const reel = state.reels.find((r) => r.id === action.payload.reelId);
      if (reel) {
        reel.isSaved = action.payload.isSaved;
        reel.savesCount = action.payload.savesCount;
      }
    },

    optimisticToggleFollow: (state, action: PayloadAction<string>) => {
      const creatorId = action.payload;
      state.reels.forEach((reel) => {
        if (reel.creator.id === creatorId) {
          const nextState = !reel.creator.isFollowing;
          reel.creator.isFollowing = nextState;
          reel.creator.followerCount =
            (reel.creator.followerCount || 0) + (nextState ? 1 : -1);
        }
      });
    },

    revertToggleFollow: (state, action: PayloadAction<ViberFollowResponse>) => {
      state.reels.forEach((reel) => {
        if (reel.creator.id === action.payload.creatorId) {
          reel.creator.isFollowing = action.payload.isFollowing;
          reel.creator.followerCount = action.payload.followerCount;
        }
      });
    },

    incrementCommentCount: (state, action: PayloadAction<string>) => {
      const reel = state.reels.find((r) => r.id === action.payload);
      if (reel) {
        reel.commentsCount += 1;
      }
    },

    decrementCommentCount: (state, action: PayloadAction<string>) => {
      const reel = state.reels.find((r) => r.id === action.payload);
      if (reel && reel.commentsCount > 0) {
        reel.commentsCount -= 1;
      }
    },

    incrementShareCount: (state, action: PayloadAction<string>) => {
      const reel = state.reels.find((r) => r.id === action.payload);
      if (reel) {
        reel.sharesCount += 1;
      }
    },

    openCommentsDrawer: (state, action: PayloadAction<string>) => {
      state.activeCommentsReelId = action.payload;
    },

    closeCommentsDrawer: (state) => {
      state.activeCommentsReelId = null;
    },

    openShareModal: (state, action: PayloadAction<ViberReel>) => {
      state.shareModalReel = action.payload;
    },

    closeShareModal: (state) => {
      state.shareModalReel = null;
    },

    openMoreOptions: (state, action: PayloadAction<ViberReel>) => {
      state.moreOptionsReel = action.payload;
    },

    closeMoreOptions: (state) => {
      state.moreOptionsReel = null;
    },
  },
});

export const {
  setLoading,
  setFetchingMore,
  setError,
  setFeedFilter,
  setFeedData,
  appendFeedData,
  setActiveIndex,
  setActiveReelId,
  toggleMute,
  setMuted,
  togglePlayPause,
  setIsPlaying,
  optimisticToggleLike,
  revertToggleLike,
  optimisticToggleSave,
  revertToggleSave,
  optimisticToggleFollow,
  revertToggleFollow,
  incrementCommentCount,
  decrementCommentCount,
  incrementShareCount,
  openCommentsDrawer,
  closeCommentsDrawer,
  openShareModal,
  closeShareModal,
  openMoreOptions,
  closeMoreOptions,
} = viberSlice.actions;

export default viberSlice.reducer;

