import type {
  Post,
  PostComment,
  PostsFeedResponse,
  PostLikeResponse,
  PostSaveResponse,
  PostFollowResponse,
  AddPostCommentPayload,
  CreatePostPayload,
  PostsFeedFilter,
  PostAuthor,
} from "@/types/posts";
import { MOCK_POSTS } from "./mockPosts";
import { MOCK_POSTS_COMMENTS } from "./mockPostsComments";

let postsStore: Post[] = JSON.parse(JSON.stringify(MOCK_POSTS));
const postsCommentsStore: Record<string, PostComment[]> = JSON.parse(
  JSON.stringify(MOCK_POSTS_COMMENTS)
);

const delay = (ms = 200): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const mockPostsService = {
  getPosts: async (
    filter: PostsFeedFilter = "all",
    cursor?: string | null,
    limit = 5
  ): Promise<PostsFeedResponse> => {
    await delay(180);

    let filtered = [...postsStore];

    if (filter === "following") {
      filtered = filtered.filter((p) => p.author.isFollowing);
      if (filtered.length === 0) {
        filtered = postsStore.slice(0, 2);
      }
    } else if (filter === "trending") {
      filtered = [...filtered].sort((a, b) => b.likesCount - a.likesCount);
    } else if (filter === "blogs") {
      filtered = filtered.filter((p) => p.isBlog);
    }

    const startIndex = cursor
      ? filtered.findIndex((p) => p.id === cursor) + 1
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

  getPostById: async (id: string): Promise<Post | null> => {
    await delay(120);
    const post = postsStore.find((p) => p.id === id);
    return post ? { ...post } : null;
  },

  likePost: async (id: string): Promise<PostLikeResponse> => {
    await delay(150);
    const post = postsStore.find((p) => p.id === id);
    if (!post) throw new Error("Post not found");

    const nextState = !post.isLiked;
    post.isLiked = nextState;
    post.likesCount += nextState ? 1 : -1;

    return {
      postId: id,
      isLiked: nextState,
      likesCount: post.likesCount,
    };
  },

  savePost: async (id: string): Promise<PostSaveResponse> => {
    await delay(150);
    const post = postsStore.find((p) => p.id === id);
    if (!post) throw new Error("Post not found");

    const nextState = !post.isSaved;
    post.isSaved = nextState;
    post.savesCount += nextState ? 1 : -1;

    return {
      postId: id,
      isSaved: nextState,
      savesCount: post.savesCount,
    };
  },

  followAuthor: async (authorId: string): Promise<PostFollowResponse> => {
    await delay(150);
    let result: PostFollowResponse | null = null;

    postsStore.forEach((p) => {
      if (p.author.id === authorId) {
        const nextState = !p.author.isFollowing;
        p.author.isFollowing = nextState;
        p.author.followerCount =
          (p.author.followerCount || 0) + (nextState ? 1 : -1);
        result = {
          authorId,
          isFollowing: nextState,
          followerCount: p.author.followerCount,
        };
      }
    });

    return (
      result || {
        authorId,
        isFollowing: true,
        followerCount: 1,
      }
    );
  },

  getComments: async (postId: string): Promise<PostComment[]> => {
    await delay(150);
    const list = postsCommentsStore[postId] || [];
    return JSON.parse(JSON.stringify(list));
  },

  addComment: async (
    payload: AddPostCommentPayload,
    userProfile?: Partial<PostAuthor>
  ): Promise<PostComment> => {
    await delay(200);
    const { postId, content, replyToId } = payload;

    const newComment: PostComment = {
      id: `pcomment-${Date.now()}`,
      postId,
      user: {
        id: userProfile?.id || "current-user",
        username: userProfile?.username || "you",
        displayName: userProfile?.displayName || userProfile?.username || "You",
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

    if (!postsCommentsStore[postId]) {
      postsCommentsStore[postId] = [];
    }

    if (replyToId) {
      const parent = postsCommentsStore[postId].find((c) => c.id === replyToId);
      if (parent) {
        if (!parent.replies) parent.replies = [];
        parent.replies.push({
          id: `preply-${Date.now()}`,
          commentId: parent.id,
          user: newComment.user,
          content: newComment.content,
          likesCount: 0,
          isLiked: false,
          createdAt: newComment.createdAt,
        });
        parent.repliesCount = (parent.repliesCount || 0) + 1;
      } else {
        postsCommentsStore[postId].unshift(newComment);
      }
    } else {
      postsCommentsStore[postId].unshift(newComment);
    }

    const post = postsStore.find((p) => p.id === postId);
    if (post) {
      post.commentsCount += 1;
    }

    return newComment;
  },

  deleteComment: async (postId: string, commentId: string): Promise<void> => {
    await delay(150);
    if (postsCommentsStore[postId]) {
      const before = postsCommentsStore[postId].length;
      postsCommentsStore[postId] = postsCommentsStore[postId].filter(
        (c) => c.id !== commentId
      );
      const after = postsCommentsStore[postId].length;
      if (before !== after) {
        const post = postsStore.find((p) => p.id === postId);
        if (post && post.commentsCount > 0) {
          post.commentsCount -= 1;
        }
      }
    }
  },

  createPost: async (
    payload: CreatePostPayload,
    authorProfile?: Partial<PostAuthor>
  ): Promise<Post> => {
    await delay(250);

    const newPost: Post = {
      id: `post-${Date.now()}`,
      author: {
        id: authorProfile?.id || "current-user",
        username: authorProfile?.username || "you",
        displayName:
          authorProfile?.displayName || authorProfile?.username || "You",
        avatarUrl:
          authorProfile?.avatarUrl ||
          "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200&auto=format&fit=crop",
        isVerified: false,
        isFollowing: false,
      },
      caption: payload.caption,
      tags: payload.tags || [],
      location: payload.location,
      media: payload.mediaUrls.map((url, idx) => ({
        id: `media-${Date.now()}-${idx}`,
        type: "image",
        url,
      })),
      likesCount: 0,
      commentsCount: 0,
      sharesCount: 0,
      savesCount: 0,
      isLiked: false,
      isSaved: false,
      createdAt: new Date().toISOString(),
      isBlog: Boolean(payload.isBlog),
      blogMetadata: payload.isBlog
        ? {
            title: payload.blogTitle || "Untitled Article",
            summary: payload.blogSummary || payload.caption.slice(0, 140),
            coverImageUrl: payload.mediaUrls[0],
            readTimeMinutes: Math.max(1, Math.ceil(payload.caption.split(" ").length / 180)),
            publishedAt: new Date().toISOString(),
          }
        : undefined,
    };

    postsStore.unshift(newPost);
    return newPost;
  },

  resetStore: () => {
    postsStore = JSON.parse(JSON.stringify(MOCK_POSTS));
  },
};

