export interface TweetAuthor {
  id: string;
  username: string;
  displayName: string;
  handle: string;
  avatarUrl: string;
  bio?: string;
  isVerified?: boolean;
  isFollowing?: boolean;
}

export interface TweetMedia {
  id: string;
  type: "image" | "video";
  url: string;
  previewUrl?: string;
  altText?: string;
}

export interface TweetReply {
  id: string;
  tweetId: string;
  author: TweetAuthor;
  text: string;
  likesCount: number;
  isLiked?: boolean;
  createdAt: string;
}

export interface Tweet {
  id: string;
  author: TweetAuthor;
  text: string;
  tags?: string[];
  mentions?: string[];
  media?: TweetMedia[];
  repliesCount: number;
  repostsCount: number;
  likesCount: number;
  viewsCount?: number;
  bookmarksCount?: number;
  isLiked?: boolean;
  isReposted?: boolean;
  isBookmarked?: boolean;
  createdAt: string;
  replyToTweetId?: string;
  replyToUsername?: string;
  quotedTweet?: Tweet;
}

export type TweetsFeedFilter = "for-you" | "following";

export interface TweetsFeedResponse {
  items: Tweet[];
  nextCursor?: string | null;
  hasMore: boolean;
  total?: number;
}

export interface TweetLikeResponse {
  tweetId: string;
  isLiked: boolean;
  likesCount: number;
}

export interface TweetRepostResponse {
  tweetId: string;
  isReposted: boolean;
  repostsCount: number;
}

export interface TweetBookmarkResponse {
  tweetId: string;
  isBookmarked: boolean;
  bookmarksCount: number;
}

export interface TweetFollowResponse {
  authorId: string;
  isFollowing: boolean;
}

export interface CreateTweetPayload {
  text: string;
  mediaUrls?: string[];
  replyToTweetId?: string;
}

export interface AddTweetReplyPayload {
  tweetId: string;
  text: string;
}

