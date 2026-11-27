# Tweets Module Architecture & Integration Guide

## 1. Overview

The **Tweets** module provides a Twitter/X-style text-first timeline for the application. Key features include:

- Fast, readable timeline focused on short text updates, code snippets, and discussions.
- Native highlighting for `@mentions`, `#hashtags`, and external links.
- Multi-image media attachment grids (1 to 4 images with proper rounded corners).
- Inline top composer featuring real-time character limit countdown (280 chars), circular progress ring, and image attachment preview.
- Twitter/X interaction suite:
  - Like with heart pulse.
  - Repost / Retweet with emerald rotation indicator.
  - Reply with full thread viewer modal.
  - Bookmark with purple indicator.
  - Native system share and clipboard copy.
- Completely isolated architecture preserving all Viber and Posts functionality.

---

## 2. Tweets Folder Structure

```
src/
├── api/
│   └── tweets/
│       ├── tweetsEndpoints.ts       # Centralized API endpoints
│       ├── tweetsTypes.ts           # DTO and API response types
│       ├── tweetsApi.ts             # API service with automatic mock fallback
│       └── index.ts
│
├── types/
│   └── tweets/
│       ├── tweets.types.ts          # Core domain models (Tweet, TweetAuthor, etc.)
│       └── index.ts
│
├── mocks/
│   └── tweets/
│       ├── mockTweets.ts            # Realistic short update datasets
│       ├── mockTweetsReplies.ts     # Threaded replies dataset
│       ├── mockTweetsService.ts     # In-memory mock service with simulated latency
│       └── index.ts
│
├── store/
│   └── slices/
│       ├── tweetsSlice.ts           # Redux Toolkit state slice
│       └── __tests__/
│           └── tweetsSlice.test.ts  # Redux reducer test suite
│
├── hooks/
│   └── tweets/
│       ├── useTweetsFeed.ts         # Timeline querying and pagination
│       ├── useTweetActions.ts       # Like, repost, bookmark, follow, share
│       ├── useTweetReplies.ts       # Reply thread management
│       ├── useTweetComposer.ts      # Composer character limit & submission
│       └── index.ts
│
├── components/
│   └── tweets/
│       ├── feed/
│       │   ├── TweetsTimeline.tsx   # Timeline container with top composer
│       │   └── TweetsHeader.tsx     # "For You" & "Following" tabs
│       ├── tweet/
│       │   ├── TweetCard.tsx        # Twitter/X card layout (avatar on left, body on right)
│       │   ├── TweetContent.tsx     # Formatted text with colored mentions/hashtags
│       │   ├── TweetMediaGrid.tsx   # 1 to 4 image attachment layout
│       │   └── TweetThreadModal.tsx # Full-thread view dialog with reply box
│       ├── composer/
│       │   └── TweetComposer.tsx    # Inline top composer with circular character ring
│       ├── actions/
│       │   ├── TweetActionBar.tsx   # Reply, Repost, Like, Views, Bookmark, Share row
│       │   ├── TweetLikeButton.tsx
│       │   ├── TweetRepostButton.tsx
│       │   ├── TweetReplyButton.tsx
│       │   ├── TweetBookmarkButton.tsx
│       │   └── TweetShareButton.tsx
│       ├── modals/
│       │   ├── TweetShareModal.tsx
│       │   └── TweetMoreOptionsModal.tsx
│       ├── shared/
│       │   ├── TweetSkeleton.tsx
│       │   └── TweetEmptyState.tsx
│       └── index.ts
│
└── pages/
    └── TweetPage.tsx               # Main entry point for the Tweets module
```

---

## 3. Reused Project Components

- `SocialUserAvatar`, `VerifiedBadge` (`@/components/shared/social`)
- `Button` (`@/components/ui/button`)
- `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle` (`@/components/ui/dialog`)
- `Spinner`, `Skeleton` (`@/components/ui/`)
- `notification` (`@/utils/notificationUtils`)
- `authSlice` authentication state (`state.auth.user`)

---

## 4. Integration Snippet

```tsx
import TweetPage from "@/pages/TweetPage";

// In your router configuration (e.g. dashboardRoutes.tsx):
{
  path: "tweets",
  element: <TweetPage />,
}
```

