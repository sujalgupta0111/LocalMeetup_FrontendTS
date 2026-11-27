import type { ViberComment } from "@/types/viber";

export const MOCK_COMMENTS: Record<string, ViberComment[]> = {
  "reel-1": [
    {
      id: "comment-101",
      reelId: "reel-1",
      user: {
        id: "user-201",
        username: "sarah_ui",
        displayName: "Sarah Jenkins",
        avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop",
        isVerified: true,
      },
      content: "This modular architecture pattern is so clean! Are you using Redux Toolkit slices or Zustand for local domain state?",
      likesCount: 142,
      isLiked: true,
      createdAt: "2026-11-20T15:10:00Z",
      repliesCount: 2,
      replies: [
        {
          id: "reply-101-1",
          commentId: "comment-101",
          user: {
            id: "creator-1",
            username: "alex_codes",
            displayName: "Alex Rivera",
            avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200&auto=format&fit=crop",
          },
          content: "Redux Toolkit for centralized features, with local component state for transient UI like swipe offsets! Best of both worlds.",
          likesCount: 56,
          isLiked: false,
          createdAt: "2026-11-20T15:25:00Z",
        },
      ],
    },
    {
      id: "comment-102",
      reelId: "reel-1",
      user: {
        id: "user-202",
        username: "dev_marco",
        displayName: "Marco Rossi",
        avatarUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200&auto=format&fit=crop",
      },
      content: "The video transition smoothness is incredible! No buffering stutter at all.",
      likesCount: 89,
      isLiked: false,
      createdAt: "2026-11-20T16:02:00Z",
      repliesCount: 0,
    },
    {
      id: "comment-103",
      reelId: "reel-1",
      user: {
        id: "user-203",
        username: "code_ninja",
        displayName: "Aarav Sharma",
        avatarUrl: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?q=80&w=200&auto=format&fit=crop",
      },
      content: "Bookmarked! Definitely integrating this into our next sprint.",
      likesCount: 24,
      isLiked: false,
      createdAt: "2026-11-20T17:40:00Z",
      repliesCount: 0,
    },
  ],
  "reel-2": [
    {
      id: "comment-201",
      reelId: "reel-2",
      user: {
        id: "user-204",
        username: "wander_guy",
        displayName: "Liam Walker",
        avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
      },
      content: "Where was this shot? The reflection on that lake is mind blowing!",
      likesCount: 312,
      isLiked: false,
      createdAt: "2026-11-19T11:20:00Z",
      repliesCount: 1,
      replies: [
        {
          id: "reply-201-1",
          commentId: "comment-201",
          user: {
            id: "creator-2",
            username: "elena_wanderer",
            displayName: "Elena Vance",
            avatarUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=200&auto=format&fit=crop",
          },
          content: "Lake Louise in Banff National Park! Sunrise at 5:45 AM before any tourists arrived 🙌",
          likesCount: 198,
          isLiked: true,
          createdAt: "2026-11-19T12:00:00Z",
        },
      ],
    },
  ],
  "reel-3": [
    {
      id: "comment-301",
      reelId: "reel-3",
      user: {
        id: "user-205",
        username: "chloe_petlover",
        displayName: "Chloe Bennett",
        avatarUrl: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200&auto=format&fit=crop",
      },
      content: "The wagging tail when he figures it out!! 😭❤️ Made my whole week.",
      likesCount: 1205,
      isLiked: true,
      createdAt: "2026-11-18T19:30:00Z",
    },
  ],
};

