import type {
  ViberReel,
  ViberComment,
  ViberFeedResponse,
  ViberLikeResponse,
  ViberSaveResponse,
  ViberFollowResponse,
  ViberShareResponse,
  ViberAddCommentPayload,
  ViberCommentLikeResponse,
  ViberFeedFilter,
} from "@/types/viber";
import { MOCK_REELS } from "./mockReels";
import { MOCK_COMMENTS } from "./mockComments";

// In-memory mutable clones for development session
let reelsStore: ViberReel[] = JSON.parse(JSON.stringify(MOCK_REELS));
const commentsStore: Record<string, ViberComment[]> = JSON.parse(
  JSON.stringify(MOCK_COMMENTS)
);

const delay = (ms = 250): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const mockViberService = {
  getFeed: async (
    filter: ViberFeedFilter = "for-you",
    cursor?: string | null,
    limit = 5
  ): Promise<ViberFeedResponse> => {
    await delay(200);

    let filtered = [...reelsStore];

    if (filter === "following") {
      filtered = filtered.filter((r) => r.creator.isFollowing);
      // Fallback if following list is empty
      if (filtered.length === 0) {
        filtered = reelsStore.slice(0, 3);
      }
    } else if (filter === "trending") {
      filtered = [...filtered].sort((a, b) => b.likesCount - a.likesCount);
    }

    const startIndex = cursor
      ? filtered.findIndex((r) => r.id === cursor) + 1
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

  getReelById: async (id: string): Promise<ViberReel | null> => {
    await delay(150);
    const reel = reelsStore.find((r) => r.id === id);
    return reel ? { ...reel } : null;
  },

  likeReel: async (id: string): Promise<ViberLikeResponse> => {
    await delay(150);
    const reel = reelsStore.find((r) => r.id === id);
    if (!reel) throw new Error("Reel not found");

    const newLikedState = !reel.isLiked;
    reel.isLiked = newLikedState;
    reel.likesCount += newLikedState ? 1 : -1;

    return {
      reelId: id,
      isLiked: newLikedState,
      likesCount: reel.likesCount,
    };
  },

  saveReel: async (id: string): Promise<ViberSaveResponse> => {
    await delay(150);
    const reel = reelsStore.find((r) => r.id === id);
    if (!reel) throw new Error("Reel not found");

    const newSavedState = !reel.isSaved;
    reel.isSaved = newSavedState;
    reel.savesCount += newSavedState ? 1 : -1;

    return {
      reelId: id,
      isSaved: newSavedState,
      savesCount: reel.savesCount,
    };
  },

  followCreator: async (creatorId: string): Promise<ViberFollowResponse> => {
    await delay(150);
    let creatorUpdated: { isFollowing: boolean; followerCount: number } | null = null;

    reelsStore.forEach((reel) => {
      if (reel.creator.id === creatorId) {
        const nextState = !reel.creator.isFollowing;
        reel.creator.isFollowing = nextState;
        reel.creator.followerCount = (reel.creator.followerCount || 0) + (nextState ? 1 : -1);
        creatorUpdated = {
          isFollowing: nextState,
          followerCount: reel.creator.followerCount,
        };
      }
    });

    return (
      creatorUpdated || {
        creatorId,
        isFollowing: true,
        followerCount: 1,
      }
    );
  },

  getComments: async (reelId: string): Promise<ViberComment[]> => {
    await delay(200);
    const list = commentsStore[reelId] || [];
    return JSON.parse(JSON.stringify(list));
  },

  addComment: async (
    payload: ViberAddCommentPayload,
    userProfile?: { id?: string; username?: string; avatarUrl?: string }
  ): Promise<ViberComment> => {
    await delay(250);
    const { reelId, content, replyToId } = payload;

    const newComment: ViberComment = {
      id: `comment-${Date.now()}`,
      reelId,
      user: {
        id: userProfile?.id || "user-current",
        username: userProfile?.username || "you",
        displayName: userProfile?.username || "You",
        avatarUrl:
          userProfile?.avatarUrl ||
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
      },
      content,
      likesCount: 0,
      isLiked: false,
      createdAt: new Date().toISOString(),
      repliesCount: 0,
      replies: [],
    };

    if (!commentsStore[reelId]) {
      commentsStore[reelId] = [];
    }

    if (replyToId) {
      const parent = commentsStore[reelId].find((c) => c.id === replyToId);
      if (parent) {
        if (!parent.replies) parent.replies = [];
        parent.replies.push({
          id: `reply-${Date.now()}`,
          commentId: parent.id,
          user: newComment.user,
          content: newComment.content,
          likesCount: 0,
          isLiked: false,
          createdAt: newComment.createdAt,
        });
        parent.repliesCount = (parent.repliesCount || 0) + 1;
      } else {
        commentsStore[reelId].unshift(newComment);
      }
    } else {
      commentsStore[reelId].unshift(newComment);
    }

    // Update reel comments count
    const reel = reelsStore.find((r) => r.id === reelId);
    if (reel) {
      reel.commentsCount += 1;
    }

    return newComment;
  },

  deleteComment: async (reelId: string, commentId: string): Promise<void> => {
    await delay(200);
    if (commentsStore[reelId]) {
      const before = commentsStore[reelId].length;
      commentsStore[reelId] = commentsStore[reelId].filter((c) => c.id !== commentId);
      const after = commentsStore[reelId].length;
      if (before !== after) {
        const reel = reelsStore.find((r) => r.id === reelId);
        if (reel && reel.commentsCount > 0) {
          reel.commentsCount -= 1;
        }
      }
    }
  },

  likeComment: async (reelId: string, commentId: string): Promise<ViberCommentLikeResponse> => {
    await delay(120);
    const comments = commentsStore[reelId] || [];
    const comment = comments.find((c) => c.id === commentId);
    if (!comment) {
      throw new Error("Comment not found");
    }

    comment.isLiked = !comment.isLiked;
    comment.likesCount += comment.isLiked ? 1 : -1;

    return {
      commentId,
      isLiked: comment.isLiked,
      likesCount: comment.likesCount,
    };
  },

  shareReel: async (id: string): Promise<ViberShareResponse> => {
    await delay(150);
    const reel = reelsStore.find((r) => r.id === id);
    if (reel) {
      reel.sharesCount += 1;
    }
    const currentOrigin =
      typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";

    return {
      reelId: id,
      sharesCount: reel ? reel.sharesCount : 1,
      shareUrl: `${currentOrigin}/dashboard/viber?reelId=${id}`,
    };
  },

  resetStore: () => {
    reelsStore = JSON.parse(JSON.stringify(MOCK_REELS));
  },
};

