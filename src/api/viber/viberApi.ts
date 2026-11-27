import { api } from "@/api/vartalap/client";
import { mockViberService } from "@/mocks/viber";
import { VIBER_ENDPOINTS } from "./viberEndpoints";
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
import type { ViberApiResponse } from "./viberTypes";

// If backend Viber endpoints are not yet deployed, fallback seamlessly to mock
const FORCE_MOCK =
  import.meta.env.VITE_USE_MOCK_VIBER === "true" ||
  import.meta.env.VITE_USE_MOCK_VIBER === undefined;

export const viberApi = {
  /**
   * Fetch paginated reels feed with filter
   */
  getFeed: async (
    filter: ViberFeedFilter = "for-you",
    cursor?: string | null,
    limit = 5
  ): Promise<ViberFeedResponse> => {
    if (FORCE_MOCK) {
      return mockViberService.getFeed(filter, cursor, limit);
    }

    try {
      const params = new URLSearchParams();
      params.append("filter", filter);
      if (cursor) params.append("cursor", cursor);
      params.append("limit", limit.toString());

      const res = await api.get<ViberApiResponse<ViberFeedResponse>>(
        `${VIBER_ENDPOINTS.feed}?${params.toString()}`
      );
      return res.data.data;
    } catch (err) {
      console.warn("Backend Viber feed unavailable, falling back to mock feed.", err);
      return mockViberService.getFeed(filter, cursor, limit);
    }
  },

  /**
   * Fetch single reel by ID
   */
  getReelById: async (id: string): Promise<ViberReel | null> => {
    if (FORCE_MOCK) {
      return mockViberService.getReelById(id);
    }

    try {
      const res = await api.get<ViberApiResponse<ViberReel>>(
        VIBER_ENDPOINTS.reelById(id)
      );
      return res.data.data;
    } catch (err) {
      console.warn(`Backend reel ${id} unavailable, falling back to mock.`, err);
      return mockViberService.getReelById(id);
    }
  },

  /**
   * Like / unlike a reel
   */
  likeReel: async (id: string): Promise<ViberLikeResponse> => {
    if (FORCE_MOCK) {
      return mockViberService.likeReel(id);
    }

    try {
      const res = await api.post<ViberApiResponse<ViberLikeResponse>>(
        VIBER_ENDPOINTS.likeReel(id)
      );
      return res.data.data;
    } catch {
      return mockViberService.likeReel(id);
    }
  },

  /**
   * Save / unsave a reel
   */
  saveReel: async (id: string): Promise<ViberSaveResponse> => {
    if (FORCE_MOCK) {
      return mockViberService.saveReel(id);
    }

    try {
      const res = await api.post<ViberApiResponse<ViberSaveResponse>>(
        VIBER_ENDPOINTS.saveReel(id)
      );
      return res.data.data;
    } catch {
      return mockViberService.saveReel(id);
    }
  },

  /**
   * Follow / unfollow a creator
   */
  followCreator: async (creatorId: string): Promise<ViberFollowResponse> => {
    if (FORCE_MOCK) {
      return mockViberService.followCreator(creatorId);
    }

    try {
      const res = await api.post<ViberApiResponse<ViberFollowResponse>>(
        VIBER_ENDPOINTS.followCreator(creatorId)
      );
      return res.data.data;
    } catch {
      return mockViberService.followCreator(creatorId);
    }
  },

  /**
   * Get comments for a reel
   */
  getComments: async (reelId: string): Promise<ViberComment[]> => {
    if (FORCE_MOCK) {
      return mockViberService.getComments(reelId);
    }

    try {
      const res = await api.get<ViberApiResponse<ViberComment[]>>(
        VIBER_ENDPOINTS.comments(reelId)
      );
      return res.data.data;
    } catch {
      return mockViberService.getComments(reelId);
    }
  },

  /**
   * Add a new comment or reply
   */
  addComment: async (
    payload: ViberAddCommentPayload,
    userProfile?: { id?: string; username?: string; avatarUrl?: string }
  ): Promise<ViberComment> => {
    if (FORCE_MOCK) {
      return mockViberService.addComment(payload, userProfile);
    }

    try {
      const res = await api.post<ViberApiResponse<ViberComment>>(
        VIBER_ENDPOINTS.comments(payload.reelId),
        payload
      );
      return res.data.data;
    } catch {
      return mockViberService.addComment(payload, userProfile);
    }
  },

  /**
   * Delete a comment
   */
  deleteComment: async (reelId: string, commentId: string): Promise<void> => {
    if (FORCE_MOCK) {
      return mockViberService.deleteComment(reelId, commentId);
    }

    try {
      await api.delete(VIBER_ENDPOINTS.commentById(reelId, commentId));
    } catch {
      return mockViberService.deleteComment(reelId, commentId);
    }
  },

  /**
   * Like a comment
   */
  likeComment: async (
    reelId: string,
    commentId: string
  ): Promise<ViberCommentLikeResponse> => {
    if (FORCE_MOCK) {
      return mockViberService.likeComment(reelId, commentId);
    }

    try {
      const res = await api.post<ViberApiResponse<ViberCommentLikeResponse>>(
        VIBER_ENDPOINTS.likeComment(reelId, commentId)
      );
      return res.data.data;
    } catch {
      return mockViberService.likeComment(reelId, commentId);
    }
  },

  /**
   * Share a reel
   */
  shareReel: async (id: string): Promise<ViberShareResponse> => {
    if (FORCE_MOCK) {
      return mockViberService.shareReel(id);
    }

    try {
      const res = await api.post<ViberApiResponse<ViberShareResponse>>(
        VIBER_ENDPOINTS.shareReel(id)
      );
      return res.data.data;
    } catch {
      return mockViberService.shareReel(id);
    }
  },
};

