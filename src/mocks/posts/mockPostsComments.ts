import type { PostComment } from "@/types/posts";

export const MOCK_POSTS_COMMENTS: Record<string, PostComment[]> = {
  "post-1": [
    {
      id: "pcomment-1",
      postId: "post-1",
      user: {
        id: "user-301",
        username: "hannah_travels",
        displayName: "Hannah Davis",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
      },
      content: "The colors in the second photo are absolutely surreal! What lens did you use for that night shot?",
      likesCount: 38,
      isLiked: true,
      createdAt: "2026-11-20T17:10:00Z",
      repliesCount: 1,
      replies: [
        {
          id: "preply-1",
          commentId: "pcomment-1",
          user: {
            id: "author-101",
            username: "sophia_visuals",
            displayName: "Sophia Chen",
            avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
          },
          content: "Shot on 35mm f/1.4! Handheld with optical stabilization at 1/60s. Thank you so much Hannah!",
          likesCount: 14,
          isLiked: false,
          createdAt: "2026-11-20T17:25:00Z",
        },
      ],
    },
    {
      id: "pcomment-2",
      postId: "post-1",
      user: {
        id: "user-302",
        username: "travel_junkie",
        displayName: "Leo Santos",
        avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
      },
      content: "Adding this exact street to my itinerary for next spring!",
      likesCount: 19,
      isLiked: false,
      createdAt: "2026-11-20T18:00:00Z",
    },
  ],
  "post-2": [
    {
      id: "pcomment-3",
      postId: "post-2",
      user: {
        id: "user-303",
        username: "frontend_dan",
        displayName: "Dan Abramov Fan",
        avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop",
      },
      content: "Great write-up Julian! Completely agree with keeping domain hooks isolated from view components.",
      likesCount: 52,
      isLiked: false,
      createdAt: "2026-11-19T10:15:00Z",
    },
  ],
};

