/**
 * Viber API Endpoint Definitions
 * Centralized endpoint URLs for Viber Reels module
 */
export const VIBER_ENDPOINTS = {
  feed: "/viber/feed",
  reelById: (id: string) => `/viber/reels/${id}`,
  likeReel: (id: string) => `/viber/reels/${id}/like`,
  saveReel: (id: string) => `/viber/reels/${id}/save`,
  shareReel: (id: string) => `/viber/reels/${id}/share`,
  comments: (reelId: string) => `/viber/reels/${reelId}/comments`,
  commentById: (reelId: string, commentId: string) =>
    `/viber/reels/${reelId}/comments/${commentId}`,
  likeComment: (reelId: string, commentId: string) =>
    `/viber/reels/${reelId}/comments/${commentId}/like`,
  followCreator: (creatorId: string) => `/viber/creators/${creatorId}/follow`,
} as const;

