import { api } from "@/api/vartalap/client";
import { mockTweetsService } from "@/mocks/tweets";
import { TWEETS_ENDPOINTS } from "./tweetsEndpoints";
import type {
  Tweet,
  TweetReply,
  TweetsFeedResponse,
  TweetLikeResponse,
  TweetRepostResponse,
  TweetBookmarkResponse,
  TweetFollowResponse,
  CreateTweetPayload,
  AddTweetReplyPayload,
  TweetsFeedFilter,
  TweetAuthor,
} from "@/types/tweets";
import type { TweetsApiResponse } from "./tweetsTypes";

const FORCE_MOCK =
  import.meta.env.VITE_USE_MOCK_TWEETS === "true" ||
  import.meta.env.VITE_USE_MOCK_TWEETS === undefined;

export const tweetsApi = {
  getTweets: async (
    filter: TweetsFeedFilter = "for-you",
    cursor?: string | null,
    limit = 10
  ): Promise<TweetsFeedResponse> => {
    if (FORCE_MOCK) {
      return mockTweetsService.getTweets(filter, cursor, limit);
    }

    try {
      const params = new URLSearchParams();
      params.append("filter", filter);
      if (cursor) params.append("cursor", cursor);
      params.append("limit", limit.toString());

      const res = await api.get<TweetsApiResponse<TweetsFeedResponse>>(
        `${TWEETS_ENDPOINTS.timeline}?${params.toString()}`
      );
      return res.data.data;
    } catch (err) {
      console.warn("Backend tweets API unavailable, falling back to mock.", err);
      return mockTweetsService.getTweets(filter, cursor, limit);
    }
  },

  getTweetById: async (id: string): Promise<Tweet | null> => {
    if (FORCE_MOCK) {
      return mockTweetsService.getTweetById(id);
    }

    try {
      const res = await api.get<TweetsApiResponse<Tweet>>(
        TWEETS_ENDPOINTS.tweetById(id)
      );
      return res.data.data;
    } catch {
      return mockTweetsService.getTweetById(id);
    }
  },

  likeTweet: async (id: string): Promise<TweetLikeResponse> => {
    if (FORCE_MOCK) {
      return mockTweetsService.likeTweet(id);
    }

    try {
      const res = await api.post<TweetsApiResponse<TweetLikeResponse>>(
        TWEETS_ENDPOINTS.likeTweet(id)
      );
      return res.data.data;
    } catch {
      return mockTweetsService.likeTweet(id);
    }
  },

  repostTweet: async (id: string): Promise<TweetRepostResponse> => {
    if (FORCE_MOCK) {
      return mockTweetsService.repostTweet(id);
    }

    try {
      const res = await api.post<TweetsApiResponse<TweetRepostResponse>>(
        TWEETS_ENDPOINTS.repostTweet(id)
      );
      return res.data.data;
    } catch {
      return mockTweetsService.repostTweet(id);
    }
  },

  bookmarkTweet: async (id: string): Promise<TweetBookmarkResponse> => {
    if (FORCE_MOCK) {
      return mockTweetsService.bookmarkTweet(id);
    }

    try {
      const res = await api.post<TweetsApiResponse<TweetBookmarkResponse>>(
        TWEETS_ENDPOINTS.bookmarkTweet(id)
      );
      return res.data.data;
    } catch {
      return mockTweetsService.bookmarkTweet(id);
    }
  },

  followAuthor: async (authorId: string): Promise<TweetFollowResponse> => {
    if (FORCE_MOCK) {
      return mockTweetsService.followAuthor(authorId);
    }

    try {
      const res = await api.post<TweetsApiResponse<TweetFollowResponse>>(
        TWEETS_ENDPOINTS.followAuthor(authorId)
      );
      return res.data.data;
    } catch {
      return mockTweetsService.followAuthor(authorId);
    }
  },

  getReplies: async (tweetId: string): Promise<TweetReply[]> => {
    if (FORCE_MOCK) {
      return mockTweetsService.getReplies(tweetId);
    }

    try {
      const res = await api.get<TweetsApiResponse<TweetReply[]>>(
        TWEETS_ENDPOINTS.replies(tweetId)
      );
      return res.data.data;
    } catch {
      return mockTweetsService.getReplies(tweetId);
    }
  },

  addReply: async (
    payload: AddTweetReplyPayload,
    userProfile?: Partial<TweetAuthor>
  ): Promise<TweetReply> => {
    if (FORCE_MOCK) {
      return mockTweetsService.addReply(payload, userProfile);
    }

    try {
      const res = await api.post<TweetsApiResponse<TweetReply>>(
        TWEETS_ENDPOINTS.replies(payload.tweetId),
        payload
      );
      return res.data.data;
    } catch {
      return mockTweetsService.addReply(payload, userProfile);
    }
  },

  createTweet: async (
    payload: CreateTweetPayload,
    authorProfile?: Partial<TweetAuthor>
  ): Promise<Tweet> => {
    if (FORCE_MOCK) {
      return mockTweetsService.createTweet(payload, authorProfile);
    }

    try {
      const res = await api.post<TweetsApiResponse<Tweet>>(
        TWEETS_ENDPOINTS.createTweet,
        payload
      );
      return res.data.data;
    } catch {
      return mockTweetsService.createTweet(payload, authorProfile);
    }
  },
};

