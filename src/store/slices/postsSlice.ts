import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  Post,
  PostsFeedFilter,
  PostsFeedResponse,
  PostLikeResponse,
  PostSaveResponse,
  PostFollowResponse,
} from "@/types/posts";

export interface PostsState {
  posts: Post[];
  feedFilter: PostsFeedFilter;
  isLoading: boolean;
  isFetchingMore: boolean;
  hasMore: boolean;
  nextCursor: string | null;
  activeCommentsPostId: string | null;
  selectedMediaForLightbox: { url: string; name?: string } | null;
  composerOpen: boolean;
  shareModalPost: Post | null;
  moreOptionsPost: Post | null;
  error: string | null;
}

const initialState: PostsState = {
  posts: [],
  feedFilter: "all",
  isLoading: false,
  isFetchingMore: false,
  hasMore: true,
  nextCursor: null,
  activeCommentsPostId: null,
  selectedMediaForLightbox: null,
  composerOpen: false,
  shareModalPost: null,
  moreOptionsPost: null,
  error: null,
};

export const postsSlice = createSlice({
  name: "posts",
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

    setFeedFilter: (state, action: PayloadAction<PostsFeedFilter>) => {
      state.feedFilter = action.payload;
      state.posts = [];
      state.nextCursor = null;
      state.hasMore = true;
    },

    setPostsData: (state, action: PayloadAction<PostsFeedResponse>) => {
      state.posts = action.payload.items;
      state.nextCursor = action.payload.nextCursor ?? null;
      state.hasMore = action.payload.hasMore;
      state.isLoading = false;
      state.error = null;
    },

    appendPostsData: (state, action: PayloadAction<PostsFeedResponse>) => {
      const existingIds = new Set(state.posts.map((p) => p.id));
      const newItems = action.payload.items.filter((p) => !existingIds.has(p.id));

      state.posts.push(...newItems);
      state.nextCursor = action.payload.nextCursor ?? null;
      state.hasMore = action.payload.hasMore;
      state.isFetchingMore = false;
    },

    optimisticToggleLike: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) {
        const nextState = !post.isLiked;
        post.isLiked = nextState;
        post.likesCount += nextState ? 1 : -1;
      }
    },

    revertToggleLike: (state, action: PayloadAction<PostLikeResponse>) => {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) {
        post.isLiked = action.payload.isLiked;
        post.likesCount = action.payload.likesCount;
      }
    },

    optimisticToggleSave: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) {
        const nextState = !post.isSaved;
        post.isSaved = nextState;
        post.savesCount += nextState ? 1 : -1;
      }
    },

    revertToggleSave: (state, action: PayloadAction<PostSaveResponse>) => {
      const post = state.posts.find((p) => p.id === action.payload.postId);
      if (post) {
        post.isSaved = action.payload.isSaved;
        post.savesCount = action.payload.savesCount;
      }
    },

    optimisticToggleFollow: (state, action: PayloadAction<string>) => {
      const authorId = action.payload;
      state.posts.forEach((p) => {
        if (p.author.id === authorId) {
          const nextState = !p.author.isFollowing;
          p.author.isFollowing = nextState;
          p.author.followerCount =
            (p.author.followerCount || 0) + (nextState ? 1 : -1);
        }
      });
    },

    revertToggleFollow: (state, action: PayloadAction<PostFollowResponse>) => {
      state.posts.forEach((p) => {
        if (p.author.id === action.payload.authorId) {
          p.author.isFollowing = action.payload.isFollowing;
          p.author.followerCount = action.payload.followerCount;
        }
      });
    },

    incrementCommentCount: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post) post.commentsCount += 1;
    },

    decrementCommentCount: (state, action: PayloadAction<string>) => {
      const post = state.posts.find((p) => p.id === action.payload);
      if (post && post.commentsCount > 0) post.commentsCount -= 1;
    },

    addNewPost: (state, action: PayloadAction<Post>) => {
      state.posts.unshift(action.payload);
    },

    openCommentsDrawer: (state, action: PayloadAction<string>) => {
      state.activeCommentsPostId = action.payload;
    },

    closeCommentsDrawer: (state) => {
      state.activeCommentsPostId = null;
    },

    openLightbox: (
      state,
      action: PayloadAction<{ url: string; name?: string }>
    ) => {
      state.selectedMediaForLightbox = action.payload;
    },

    closeLightbox: (state) => {
      state.selectedMediaForLightbox = null;
    },

    setComposerOpen: (state, action: PayloadAction<boolean>) => {
      state.composerOpen = action.payload;
    },

    openShareModal: (state, action: PayloadAction<Post>) => {
      state.shareModalPost = action.payload;
    },

    closeShareModal: (state) => {
      state.shareModalPost = null;
    },

    openMoreOptions: (state, action: PayloadAction<Post>) => {
      state.moreOptionsPost = action.payload;
    },

    closeMoreOptions: (state) => {
      state.moreOptionsPost = null;
    },
  },
});

export const {
  setLoading,
  setFetchingMore,
  setError,
  setFeedFilter,
  setPostsData,
  appendPostsData,
  optimisticToggleLike,
  revertToggleLike,
  optimisticToggleSave,
  revertToggleSave,
  optimisticToggleFollow,
  revertToggleFollow,
  incrementCommentCount,
  decrementCommentCount,
  addNewPost,
  openCommentsDrawer,
  closeCommentsDrawer,
  openLightbox,
  closeLightbox,
  setComposerOpen,
  openShareModal,
  closeShareModal,
  openMoreOptions,
  closeMoreOptions,
} = postsSlice.actions;

export default postsSlice.reducer;

