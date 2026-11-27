export interface ViberCreator {
  id: string;
  username: string;
  displayName: string;
  avatarUrl: string;
  bio?: string;
  isVerified?: boolean;
  isFollowing?: boolean;
  followerCount?: number;
}

export interface ViberAudioTrack {
  id: string;
  title: string;
  artist: string;
  audioUrl?: string;
  coverUrl?: string;
  duration?: number;
}

export interface ViberReel {
  id: string;
  videoUrl: string;
  thumbnailUrl: string;
  caption: string;
  tags: string[];
  creator: ViberCreator;
  audio?: ViberAudioTrack;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  savesCount: number;
  isLiked?: boolean;
  isSaved?: boolean;
  createdAt: string;
  duration?: number;
  aspectRatio?: string;
}

export interface ViberCommentReply {
  id: string;
  commentId: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string;
  };
  content: string;
  likesCount: number;
  isLiked?: boolean;
  createdAt: string;
}

export interface ViberComment {
  id: string;
  reelId: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    avatarUrl: string;
    isVerified?: boolean;
  };
  content: string;
  likesCount: number;
  isLiked?: boolean;
  createdAt: string;
  repliesCount?: number;
  replies?: ViberCommentReply[];
}

export type ViberFeedFilter = "for-you" | "following" | "trending";

export interface ViberPagination {
  cursor?: string | null;
  limit?: number;
  hasMore: boolean;
  total?: number;
}

export interface ViberFeedResponse {
  items: ViberReel[];
  nextCursor?: string | null;
  hasMore: boolean;
  total?: number;
}

export interface ViberLikeResponse {
  reelId: string;
  isLiked: boolean;
  likesCount: number;
}

export interface ViberSaveResponse {
  reelId: string;
  isSaved: boolean;
  savesCount: number;
}

export interface ViberFollowResponse {
  creatorId: string;
  isFollowing: boolean;
  followerCount: number;
}

export interface ViberShareResponse {
  reelId: string;
  sharesCount: number;
  shareUrl: string;
}

export interface ViberAddCommentPayload {
  reelId: string;
  content: string;
  replyToId?: string;
}

export interface ViberCommentLikeResponse {
  commentId: string;
  isLiked: boolean;
  likesCount: number;
}

