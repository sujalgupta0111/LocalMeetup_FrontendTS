export const TWEETS_ENDPOINTS = {
  timeline: "/tweets/timeline",
  tweetById: (id: string) => `/tweets/${id}`,
  likeTweet: (id: string) => `/tweets/${id}/like`,
  repostTweet: (id: string) => `/tweets/${id}/repost`,
  bookmarkTweet: (id: string) => `/tweets/${id}/bookmark`,
  replies: (tweetId: string) => `/tweets/${tweetId}/replies`,
  followAuthor: (authorId: string) => `/tweets/authors/${authorId}/follow`,
  createTweet: "/tweets",
} as const;

