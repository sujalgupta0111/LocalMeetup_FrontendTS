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
import { MOCK_TWEETS } from "./mockTweets";
import { MOCK_TWEET_REPLIES } from "./mockTweetsReplies";

let tweetsStore: Tweet[] = JSON.parse(JSON.stringify(MOCK_TWEETS));
const repliesStore: Record<string, TweetReply[]> = JSON.parse(
  JSON.stringify(MOCK_TWEET_REPLIES)
);

const delay = (ms = 180): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const mockTweetsService = {
  getTweets: async (
    filter: TweetsFeedFilter = "for-you",
    cursor?: string | null,
    limit = 10
  ): Promise<TweetsFeedResponse> => {
    await delay(160);

    let filtered = [...tweetsStore];

    if (filter === "following") {
      filtered = filtered.filter((t) => t.author.isFollowing);
      if (filtered.length === 0) {
        filtered = tweetsStore.slice(0, 2);
      }
    }

    const startIndex = cursor
      ? filtered.findIndex((t) => t.id === cursor) + 1
      : 0;

    const items = filtered.slice(startIndex, startIndex + limit);
    const nextCursor =
      startIndex + limit < filtered.length
        ? items[items.length - 1]?.id ?? null
        : null;

    return {
      items,
      nextCursor,
      hasMore: Boolean(nextCursor),
      total: filtered.length,
    };
  },

  getTweetById: async (id: string): Promise<Tweet | null> => {
    await delay(120);
    const tweet = tweetsStore.find((t) => t.id === id);
    return tweet ? { ...tweet } : null;
  },

  likeTweet: async (id: string): Promise<TweetLikeResponse> => {
    await delay(140);
    const tweet = tweetsStore.find((t) => t.id === id);
    if (!tweet) throw new Error("Tweet not found");

    const nextState = !tweet.isLiked;
    tweet.isLiked = nextState;
    tweet.likesCount += nextState ? 1 : -1;

    return {
      tweetId: id,
      isLiked: nextState,
      likesCount: tweet.likesCount,
    };
  },

  repostTweet: async (id: string): Promise<TweetRepostResponse> => {
    await delay(140);
    const tweet = tweetsStore.find((t) => t.id === id);
    if (!tweet) throw new Error("Tweet not found");

    const nextState = !tweet.isReposted;
    tweet.isReposted = nextState;
    tweet.repostsCount += nextState ? 1 : -1;

    return {
      tweetId: id,
      isReposted: nextState,
      repostsCount: tweet.repostsCount,
    };
  },

  bookmarkTweet: async (id: string): Promise<TweetBookmarkResponse> => {
    await delay(140);
    const tweet = tweetsStore.find((t) => t.id === id);
    if (!tweet) throw new Error("Tweet not found");

    const nextState = !tweet.isBookmarked;
    tweet.isBookmarked = nextState;
    tweet.bookmarksCount = (tweet.bookmarksCount || 0) + (nextState ? 1 : -1);

    return {
      tweetId: id,
      isBookmarked: nextState,
      bookmarksCount: tweet.bookmarksCount,
    };
  },

  followAuthor: async (authorId: string): Promise<TweetFollowResponse> => {
    await delay(140);
    let isNowFollowing = true;

    tweetsStore.forEach((t) => {
      if (t.author.id === authorId) {
        t.author.isFollowing = !t.author.isFollowing;
        isNowFollowing = Boolean(t.author.isFollowing);
      }
    });

    return {
      authorId,
      isFollowing: isNowFollowing,
    };
  },

  getReplies: async (tweetId: string): Promise<TweetReply[]> => {
    await delay(150);
    const list = repliesStore[tweetId] || [];
    return JSON.parse(JSON.stringify(list));
  },

  addReply: async (
    payload: AddTweetReplyPayload,
    userProfile?: Partial<TweetAuthor>
  ): Promise<TweetReply> => {
    await delay(200);
    const { tweetId, text } = payload;

    const newReply: TweetReply = {
      id: `treply-${Date.now()}`,
      tweetId,
      author: {
        id: userProfile?.id || "current-user",
        username: userProfile?.username || "you",
        displayName: userProfile?.displayName || userProfile?.username || "You",
        handle: userProfile?.handle || `@${userProfile?.username || "you"}`,
        avatarUrl:
          userProfile?.avatarUrl ||
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
      },
      text,
      likesCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
    };

    if (!repliesStore[tweetId]) {
      repliesStore[tweetId] = [];
    }
    repliesStore[tweetId].push(newReply);

    const tweet = tweetsStore.find((t) => t.id === tweetId);
    if (tweet) {
      tweet.repliesCount += 1;
    }

    return newReply;
  },

  createTweet: async (
    payload: CreateTweetPayload,
    authorProfile?: Partial<TweetAuthor>
  ): Promise<Tweet> => {
    await delay(220);

    const tags = (payload.text.match(/#[a-zA-Z0-9_]+/g) || []).map((t) =>
      t.slice(1)
    );
    const mentions = (payload.text.match(/@[a-zA-Z0-9_]+/g) || []).map((m) =>
      m.slice(1)
    );

    const newTweet: Tweet = {
      id: `tweet-${Date.now()}`,
      author: {
        id: authorProfile?.id || "current-user",
        username: authorProfile?.username || "you",
        displayName:
          authorProfile?.displayName || authorProfile?.username || "You",
        handle: authorProfile?.handle || `@${authorProfile?.username || "you"}`,
        avatarUrl:
          authorProfile?.avatarUrl ||
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
        isVerified: false,
        isFollowing: false,
      },
      text: payload.text,
      tags,
      mentions,
      media: payload.mediaUrls?.map((url, idx) => ({
        id: `tmedia-${Date.now()}-${idx}`,
        type: "image",
        url,
      })),
      repliesCount: 0,
      repostsCount: 0,
      likesCount: 0,
      viewsCount: 1,
      bookmarksCount: 0,
      isLiked: false,
      isReposted: false,
      isBookmarked: false,
      createdAt: new Date().toISOString(),
      replyToTweetId: payload.replyToTweetId,
    };

    tweetsStore.unshift(newTweet);
    return newTweet;
  },

  resetStore: () => {
    tweetsStore = JSON.parse(JSON.stringify(MOCK_TWEETS));
  },
};

