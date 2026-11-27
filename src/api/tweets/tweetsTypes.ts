export type {
  Tweet,
  TweetAuthor,
  TweetMedia,
  TweetReply,
  TweetsFeedFilter,
  TweetsFeedResponse,
  TweetLikeResponse,
  TweetRepostResponse,
  TweetBookmarkResponse,
  TweetFollowResponse,
  CreateTweetPayload,
  AddTweetReplyPayload,
} from "@/types/tweets";

export interface TweetsApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

