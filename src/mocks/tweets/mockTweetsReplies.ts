import type { TweetReply } from "@/types/tweets";

export const MOCK_TWEET_REPLIES: Record<string, TweetReply[]> = {
  "tweet-1": [
    {
      id: "treply-101",
      tweetId: "tweet-1",
      author: {
        id: "tauthor-5",
        username: "marcus_dev",
        displayName: "Marcus Brody",
        handle: "@marcus_dev",
        avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200&auto=format&fit=crop",
        isVerified: false,
      },
      text: "100% agreed on URL state. So many people duplicate pagination/filter state in Redux when query parameters give you shareability for free!",
      likesCount: 34,
      isLiked: true,
      createdAt: "2026-11-20T18:40:00Z",
    },
    {
      id: "treply-102",
      tweetId: "tweet-1",
      author: {
        id: "tauthor-6",
        username: "clara_cloud",
        displayName: "Clara Zhang",
        handle: "@clara_cloud",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
        isVerified: true,
      },
      text: "Curious on your thoughts regarding TanStack Query for server state alongside colocation?",
      likesCount: 12,
      isLiked: false,
      createdAt: "2026-11-20T19:05:00Z",
    },
  ],
  "tweet-2": [
    {
      id: "treply-201",
      tweetId: "tweet-2",
      author: {
        id: "tauthor-7",
        username: "ux_kevin",
        displayName: "Kevin Palmer",
        handle: "@ux_kevin",
        avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop",
        isVerified: false,
      },
      text: "The subtle border contrast on those dark cards is perfection. Great work Sarah!",
      likesCount: 9,
      isLiked: false,
      createdAt: "2026-11-20T16:10:00Z",
    },
  ],
};

