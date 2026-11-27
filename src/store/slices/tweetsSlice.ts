import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type {
  Tweet,
  TweetsFeedFilter,
  TweetsFeedResponse,
  TweetLikeResponse,
  TweetRepostResponse,
  TweetBookmarkResponse,
} from "@/types/tweets";

export interface TweetsState {
  tweets: Tweet[];
  feedFilter: TweetsFeedFilter;
  isLoading: boolean;
  isFetchingMore: boolean;
  hasMore: boolean;
  nextCursor: string | null;
  activeThreadTweetId: string | null;
  shareModalTweet: Tweet | null;
  moreOptionsTweet: Tweet | null;
  error: string | null;
}

const initialState: TweetsState = {
  tweets: [],
  feedFilter: "for-you",
  isLoading: false,
  isFetchingMore: false,
  hasMore: true,
  nextCursor: null,
  activeThreadTweetId: null,
  shareModalTweet: null,
  moreOptionsTweet: null,
  error: null,
};

export const tweetsSlice = createSlice({
  name: "tweets",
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

    setFeedFilter: (state, action: PayloadAction<TweetsFeedFilter>) => {
      state.feedFilter = action.payload;
      state.tweets = [];
      state.nextCursor = null;
      state.hasMore = true;
    },

    setTweetsData: (state, action: PayloadAction<TweetsFeedResponse>) => {
      state.tweets = action.payload.items;
      state.nextCursor = action.payload.nextCursor ?? null;
      state.hasMore = action.payload.hasMore;
      state.isLoading = false;
      state.error = null;
    },

    appendTweetsData: (state, action: PayloadAction<TweetsFeedResponse>) => {
      const existingIds = new Set(state.tweets.map((t) => t.id));
      const newItems = action.payload.items.filter((t) => !existingIds.has(t.id));

      state.tweets.push(...newItems);
      state.nextCursor = action.payload.nextCursor ?? null;
      state.hasMore = action.payload.hasMore;
      state.isFetchingMore = false;
    },

    optimisticToggleLike: (state, action: PayloadAction<string>) => {
      const tweet = state.tweets.find((t) => t.id === action.payload);
      if (tweet) {
        const nextState = !tweet.isLiked;
        tweet.isLiked = nextState;
        tweet.likesCount += nextState ? 1 : -1;
      }
    },

    revertToggleLike: (state, action: PayloadAction<TweetLikeResponse>) => {
      const tweet = state.tweets.find((t) => t.id === action.payload.tweetId);
      if (tweet) {
        tweet.isLiked = action.payload.isLiked;
        tweet.likesCount = action.payload.likesCount;
      }
    },

    optimisticToggleRepost: (state, action: PayloadAction<string>) => {
      const tweet = state.tweets.find((t) => t.id === action.payload);
      if (tweet) {
        const nextState = !tweet.isReposted;
        tweet.isReposted = nextState;
        tweet.repostsCount += nextState ? 1 : -1;
      }
    },

    revertToggleRepost: (state, action: PayloadAction<TweetRepostResponse>) => {
      const tweet = state.tweets.find((t) => t.id === action.payload.tweetId);
      if (tweet) {
        tweet.isReposted = action.payload.isReposted;
        tweet.repostsCount = action.payload.repostsCount;
      }
    },

    optimisticToggleBookmark: (state, action: PayloadAction<string>) => {
      const tweet = state.tweets.find((t) => t.id === action.payload);
      if (tweet) {
        const nextState = !tweet.isBookmarked;
        tweet.isBookmarked = nextState;
        tweet.bookmarksCount = (tweet.bookmarksCount || 0) + (nextState ? 1 : -1);
      }
    },

    revertToggleBookmark: (
      state,
      action: PayloadAction<TweetBookmarkResponse>
    ) => {
      const tweet = state.tweets.find((t) => t.id === action.payload.tweetId);
      if (tweet) {
        tweet.isBookmarked = action.payload.isBookmarked;
        tweet.bookmarksCount = action.payload.bookmarksCount;
      }
    },

    optimisticToggleFollow: (state, action: PayloadAction<string>) => {
      const authorId = action.payload;
      state.tweets.forEach((t) => {
        if (t.author.id === authorId) {
          t.author.isFollowing = !t.author.isFollowing;
        }
      });
    },

    incrementRepliesCount: (state, action: PayloadAction<string>) => {
      const tweet = state.tweets.find((t) => t.id === action.payload);
      if (tweet) {
        tweet.repliesCount += 1;
      }
    },

    addNewTweet: (state, action: PayloadAction<Tweet>) => {
      state.tweets.unshift(action.payload);
    },

    openThreadModal: (state, action: PayloadAction<string>) => {
      state.activeThreadTweetId = action.payload;
    },

    closeThreadModal: (state) => {
      state.activeThreadTweetId = null;
    },

    openShareModal: (state, action: PayloadAction<Tweet>) => {
      state.shareModalTweet = action.payload;
    },

    closeShareModal: (state) => {
      state.shareModalTweet = null;
    },

    openMoreOptions: (state, action: PayloadAction<Tweet>) => {
      state.moreOptionsTweet = action.payload;
    },

    closeMoreOptions: (state) => {
      state.moreOptionsTweet = null;
    },
  },
});

export const {
  setLoading,
  setFetchingMore,
  setError,
  setFeedFilter,
  setTweetsData,
  appendTweetsData,
  optimisticToggleLike,
  revertToggleLike,
  optimisticToggleRepost,
  revertToggleRepost,
  optimisticToggleBookmark,
  revertToggleBookmark,
  optimisticToggleFollow,
  incrementRepliesCount,
  addNewTweet,
  openThreadModal,
  closeThreadModal,
  openShareModal,
  closeShareModal,
  openMoreOptions,
  closeMoreOptions,
} = tweetsSlice.actions;

export default tweetsSlice.reducer;

