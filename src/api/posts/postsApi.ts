import { api } from "@/api/vartalap/client";
import { mockPostsService } from "@/mocks/posts";
import { POSTS_ENDPOINTS } from "./postsEndpoints";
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
import type { PostsApiResponse } from "./postsTypes";

const FORCE_MOCK =
  import.meta.env.VITE_USE_MOCK_POSTS === "true" ||
  import.meta.env.VITE_USE_MOCK_POSTS === undefined;

export const postsApi = {
  getPosts: async (
    filter: PostsFeedFilter = "all",
    cursor?: string | null,
    limit = 5
  ): Promise<PostsFeedResponse> => {
    if (FORCE_MOCK) {
      return mockPostsService.getPosts(filter, cursor, limit);
    }

    try {
      const params = new URLSearchParams();
      params.append("filter", filter);
      if (cursor) params.append("cursor", cursor);
      params.append("limit", limit.toString());

      const res = await api.get<PostsApiResponse<PostsFeedResponse>>(
        `${POSTS_ENDPOINTS.feed}?${params.toString()}`
      );
      return res.data.data;
    } catch (err) {
      console.warn("Backend posts API unavailable, using mock fallback.", err);
      return mockPostsService.getPosts(filter, cursor, limit);
    }
  },

  getPostById: async (id: string): Promise<Post | null> => {
    if (FORCE_MOCK) {
      return mockPostsService.getPostById(id);
    }

    try {
      const res = await api.get<PostsApiResponse<Post>>(
        POSTS_ENDPOINTS.postById(id)
      );
      return res.data.data;
    } catch {
      return mockPostsService.getPostById(id);
    }
  },

  likePost: async (id: string): Promise<PostLikeResponse> => {
    if (FORCE_MOCK) {
      return mockPostsService.likePost(id);
    }

    try {
      const res = await api.post<PostsApiResponse<PostLikeResponse>>(
        POSTS_ENDPOINTS.likePost(id)
      );
      return res.data.data;
    } catch {
      return mockPostsService.likePost(id);
    }
  },

  savePost: async (id: string): Promise<PostSaveResponse> => {
    if (FORCE_MOCK) {
      return mockPostsService.savePost(id);
    }

    try {
      const res = await api.post<PostsApiResponse<PostSaveResponse>>(
        POSTS_ENDPOINTS.savePost(id)
      );
      return res.data.data;
    } catch {
      return mockPostsService.savePost(id);
    }
  },

  followAuthor: async (authorId: string): Promise<PostFollowResponse> => {
    if (FORCE_MOCK) {
      return mockPostsService.followAuthor(authorId);
    }

    try {
      const res = await api.post<PostsApiResponse<PostFollowResponse>>(
        POSTS_ENDPOINTS.followAuthor(authorId)
      );
      return res.data.data;
    } catch {
      return mockPostsService.followAuthor(authorId);
    }
  },

  getComments: async (postId: string): Promise<PostComment[]> => {
    if (FORCE_MOCK) {
      return mockPostsService.getComments(postId);
    }

    try {
      const res = await api.get<PostsApiResponse<PostComment[]>>(
        POSTS_ENDPOINTS.comments(postId)
      );
      return res.data.data;
    } catch {
      return mockPostsService.getComments(postId);
    }
  },

  addComment: async (
    payload: AddPostCommentPayload,
    userProfile?: Partial<PostAuthor>
  ): Promise<PostComment> => {
    if (FORCE_MOCK) {
      return mockPostsService.addComment(payload, userProfile);
    }

    try {
      const res = await api.post<PostsApiResponse<PostComment>>(
        POSTS_ENDPOINTS.comments(payload.postId),
        payload
      );
      return res.data.data;
    } catch {
      return mockPostsService.addComment(payload, userProfile);
    }
  },

  deleteComment: async (postId: string, commentId: string): Promise<void> => {
    if (FORCE_MOCK) {
      return mockPostsService.deleteComment(postId, commentId);
    }

    try {
      await api.delete(POSTS_ENDPOINTS.commentById(postId, commentId));
    } catch {
      return mockPostsService.deleteComment(postId, commentId);
    }
  },

  createPost: async (
    payload: CreatePostPayload,
    authorProfile?: Partial<PostAuthor>
  ): Promise<Post> => {
    if (FORCE_MOCK) {
      return mockPostsService.createPost(payload, authorProfile);
    }

    try {
      const res = await api.post<PostsApiResponse<Post>>(
        POSTS_ENDPOINTS.createPost,
        payload
      );
      return res.data.data;
    } catch {
      return mockPostsService.createPost(payload, authorProfile);
    }
  },
};
