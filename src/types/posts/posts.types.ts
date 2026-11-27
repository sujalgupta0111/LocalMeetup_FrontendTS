export interface PostAuthor {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  isVerified?: boolean;
  isFollowing?: boolean;
  followerCount?: number;
}

export interface PostMedia {
  id: string;
  type: "image" | "video";
  url: string;
  thumbnailUrl?: string;
  width?: number;
  height?: number;
  altText?: string;
}

export interface PostCommentReply {
  id: string;
  commentId: string;
  user: PostAuthor;
  content: string;
  likesCount: number;
  isLiked?: boolean;
  createdAt: string;
}

export interface PostComment {
  id: string;
  postId: string;
  user: PostAuthor;
  content: string;
  likesCount: number;
  isLiked?: boolean;
  createdAt: string;
  repliesCount?: number;
  replies?: PostCommentReply[];
}

export interface BlogMetadata {
  title: string;
  summary: string;
  coverImageUrl?: string;
  readTimeMinutes: number;
  publishedAt: string;
  contentMarkdown?: string;
}

export interface Post {
  id: string;
  author: PostAuthor;
  caption: string;
  tags: string[];
  media: PostMedia[];
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  savesCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
  location?: string;
  isBlog?: boolean;
  blogMetadata?: BlogMetadata;
}

export type PostsFeedFilter = "all" | "following" | "trending" | "blogs";

export interface PostsFeedResponse {
  items: Post[];
  nextCursor?: string | null;
  hasMore: boolean;
  total?: number;
}

export interface PostLikeResponse {
  postId: string;
  isLiked: boolean;
  likesCount: number;
}

export interface PostSaveResponse {
  postId: string;
  isSaved: boolean;
  savesCount: number;
}

export interface PostFollowResponse {
  authorId: string;
  isFollowing: boolean;
  followerCount: number;
}

export interface PostShareResponse {
  postId: string;
  sharesCount: number;
  shareUrl: string;
}

export interface AddPostCommentPayload {
  postId: string;
  content: string;
  replyToId?: string;
}

export interface CreatePostPayload {
  caption: string;
  mediaUrls: string[];
  tags?: string[];
  location?: string;
  isBlog?: boolean;
  blogTitle?: string;
  blogSummary?: string;
}

