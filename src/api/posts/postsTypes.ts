export type {
  Post,
  PostAuthor,
  PostMedia,
  PostComment,
  PostCommentReply,
  BlogMetadata,
  PostsFeedFilter,
  PostsFeedResponse,
  PostLikeResponse,
  PostSaveResponse,
  PostFollowResponse,
  PostShareResponse,
  AddPostCommentPayload,
  CreatePostPayload,
} from "@/types/posts";

export interface PostsApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

