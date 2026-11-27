# Viber Module Architecture & Integration Guide

## 1. Overview

**Viber** is an Instagram Reels-inspired, full-screen vertical short-video feed module developed for the application. It delivers a fluid short-form content experience featuring:

- Vertical snap scrolling with wheel, keyboard, and touch navigation.
- Controlled single-active video playback with adjacent preload strategies.
- Optimistic actions (like, follow, save, share) with rollback protection.
- Threaded comments drawer (responsive: side sheet on desktop, bottom sheet on mobile).
- Ambient background atmosphere synchronized with the active reel's thumbnail on widescreen layouts.
- Completely isolated modular folder structure that preserves all existing features.

---

## 2. Viber Folder Structure

All Viber functionality resides inside dedicated subdirectories:

```
src/
├── api/
│   └── viber/
│       ├── viberEndpoints.ts      # Centralized API endpoint routes
│       ├── viberTypes.ts          # API response and DTO interfaces
│       ├── viberApi.ts            # Centralized API service with transparent fallback
│       └── index.ts
│
├── types/
│   └── viber/
│       ├── viber.types.ts         # Domain data models (ViberReel, ViberCreator, etc.)
│       └── index.ts
│
├── mocks/
│   └── viber/
│       ├── mockReels.ts           # Sample high-performance CDN short videos & metadata
│       ├── mockComments.ts        # Threaded mock comments and replies
│       ├── mockViberService.ts    # Stateful in-memory mock service with latency simulation
│       └── index.ts
│
├── store/
│   └── slices/
│       └── viberSlice.ts          # Redux Toolkit state slice for Viber
│
├── hooks/
│   └── viber/
│       ├── useViberFeed.ts        # Feed fetching, pagination, and filter selection
│       ├── useActiveReel.ts       # Active reel index, total count, navigation state
│       ├── useVideoPlayback.ts    # Video element ref, play/pause, volume, seek, double-tap
│       ├── useReelNavigation.ts   # Throttled wheel scroll, keyboard shortcuts, swipe gestures
│       ├── useReelActions.ts      # Like, save, follow, share, and modal openers
│       ├── useReelComments.ts     # Comment querying, submission, liking, deletion
│       └── index.ts
│
├── components/
│   └── viber/
│       ├── layout/
│       │   ├── ViberHeader.tsx    # Filter tabs ("For You", "Following", "Trending"), mute toggle
│       │   └── ViberLayout.tsx    # Centered viewport with ambient background glow
│       ├── reel/
│       │   ├── ViberReelFeed.tsx      # Vertical snap container & IntersectionObserver
│       │   ├── ViberReelItem.tsx      # Individual reel card (9:16 aspect ratio)
│       │   ├── ViberReelVideo.tsx     # Controlled <video> element with tap/double-tap
│       │   ├── ViberReelActions.tsx   # Floating right action column
│       │   ├── ViberReelCaption.tsx   # Creator handle, caption, expandable text, audio track
│       │   ├── ViberReelProgress.tsx  # Sleek bottom progress scrubber
│       │   └── ViberReelLoader.tsx    # Buffering spinner overlay
│       ├── actions/
│       │   ├── ViberLikeButton.tsx    # Animated like button
│       │   ├── ViberCommentButton.tsx # Comment trigger button
│       │   ├── ViberShareButton.tsx   # Share trigger button
│       │   ├── ViberSaveButton.tsx    # Bookmark / save button
│       │   └── ViberFollowButton.tsx  # Reusable follow/following button
│       ├── creator/
│       │   ├── ViberCreatorAvatar.tsx # Story ring avatar with follow '+' badge
│       │   └── ViberCreatorInfo.tsx   # Verified username, profile link
│       ├── comments/
│       │   ├── ViberCommentsDrawer.tsx # Responsive sheet/drawer
│       │   ├── ViberCommentList.tsx   # Scrollable comments list
│       │   ├── ViberCommentItem.tsx   # Single comment with likes & delete
│       │   └── ViberCommentInput.tsx  # Input with emoji picker & submit
│       ├── modals/
│       │   ├── ViberShareModal.tsx    # Share modal with clipboard copy & Web Share API
│       │   └── ViberMoreOptions.tsx   # Options modal (report, not interested, mute)
│       ├── shared/
│       │   ├── ViberIconButton.tsx    # Base glassmorphic floating action button
│       │   ├── ViberEmptyState.tsx    # Empty state graphic
│       │   ├── ViberDoubleTapHeart.tsx# Animated heart burst on double-tap
│       │   └── ViberVolumeIndicator.tsx # Floating volume HUD
│       └── index.ts
│
└── pages/
    └── ViberPage.tsx              # Main entry point for the Viber module
```

---

## 3. Main Entry Point

The entry point for the Viber module is:

```tsx
import ViberPage from "@/pages/ViberPage";
```

`ViberPage.tsx` integrates the feed, layout, comments drawer, share modal, and options dialog into a unified experience that can be embedded into any route or layout without side effects.

---

## 4. Component Responsibilities

| Component | Responsibility |
|---|---|
| `ViberPage` | Orchestrates top-level Viber layout, loads initial feed data, and mounts modals. |
| `ViberLayout` | Wraps feed with ambient thumbnail background glow and places `ViberHeader`. |
| `ViberHeader` | Houses feed category tabs (For You / Following / Trending) and sound toggle. |
| `ViberReelFeed` | Provides the CSS scroll snap container, tracks active video index via `IntersectionObserver`, and handles wheel throttling. |
| `ViberReelItem` | Structures the 9:16 card, layers overlays (caption, actions, sound toggle, progress). |
| `ViberReelVideo` | Owns the native `<video>` element, handles autoplay restrictions, buffering, single-tap to pause, and double-tap to like. |
| `ViberReelActions` | Right-side interaction column with counters and animated buttons. |
| `ViberReelCaption` | Formats caption, highlights `#hashtags`, handles expansion, and renders scrolling audio track info. |
| `ViberReelProgress` | Bottom scrubber showing playback position. |
| `ViberCommentsDrawer` | Responsive drawer (Side Sheet on desktop, Bottom Drawer on mobile). |
| `ViberShareModal` | Copy link with toast confirmation and native `navigator.share` fallback. |
| `ViberMoreOptions` | Context options for reporting or muting creators. |

---

## 5. API Architecture & Contracts

`src/api/viber/viberApi.ts` connects directly to the existing project Axios instance (`api` from `@/api/vartalap/client`) and includes automatic fallback to `mockViberService` when backend endpoints are not yet deployed.

### Endpoints Specification

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/viber/feed?filter={filter}&cursor={cursor}&limit={limit}` | Fetch paginated reels feed |
| `GET` | `/viber/reels/:id` | Fetch specific reel by ID |
| `POST` | `/viber/reels/:id/like` | Like / unlike reel |
| `POST` | `/viber/reels/:id/save` | Bookmark / save reel |
| `POST` | `/viber/reels/:id/share` | Track share count |
| `GET` | `/viber/reels/:id/comments` | Fetch comments for reel |
| `POST` | `/viber/reels/:id/comments` | Post comment / reply |
| `DELETE`| `/viber/reels/:id/comments/:commentId` | Delete comment |
| `POST` | `/viber/reels/:id/comments/:commentId/like` | Like / unlike comment |
| `POST` | `/viber/creators/:creatorId/follow` | Follow / unfollow creator |

---

## 6. State Management

Viber uses Redux Toolkit (`viberSlice.ts`) registered under the `viber` key in `src/store/store.ts`:

- `reels`: Array of loaded `ViberReel` items.
- `activeReelId`: Currently centered/playing reel ID.
- `activeIndex`: Current index in feed.
- `feedFilter`: Active tab (`"for-you" | "following" | "trending"`).
- `isMuted`: Audio mute state (default `true` to ensure cross-browser autoplay compatibility).
- `isPlaying`: Playback active flag.
- `isLoading`: Initial feed loading flag.
- `isFetchingMore`: Pagination background fetching flag.
- `hasMore`: Feed end-of-list flag.
- `nextCursor`: Pagination cursor token.
- `activeCommentsReelId`: Reel ID for which comments drawer is open.
- `shareModalReel`: Target reel for share modal.
- `moreOptionsReel`: Target reel for options dialog.

Transient UI state (such as video progress, buffering, and double-tap heart triggers) is kept locally inside component hooks for optimal frame rates.

---

## 7. Video Playback & Lifecycle Management

1. **Single Active Video Rule**: Only the active reel at `activeIndex` has its `<video>` actively playing. Inactive videos are paused and preserved.
2. **Adjacent Preload**:
   - The active reel uses `preload="auto"`.
   - Inactive reels use `preload="metadata"` so first-frame rendering is instant without consuming full video bandwidth.
3. **Autoplay Policy Handling**:
   - Modern browsers block unmuted autoplay.
   - If `video.play()` fails due to `NotAllowedError`, `useVideoPlayback` automatically switches `isMuted = true` and re-triggers playback so videos never freeze.
4. **Smooth Transitions**:
   - The feed uses CSS scroll snap (`snap-y snap-mandatory`).
   - `IntersectionObserver` watches items with a 65% threshold to update the active index without stuttering.
   - Mouse wheel events are throttled (500ms cooldown) to prevent jumping multiple reels on fast trackpads.

---

## 8. Existing Shared Components Reused

The Viber module reuses the project's existing UI primitives and utilities:

- `Button` (`@/components/ui/button`)
- `Avatar`, `AvatarImage`, `AvatarFallback` (`@/components/ui/avatar`)
- `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle` (`@/components/ui/dialog`)
- `Sheet`, `SheetContent`, `SheetHeader`, `SheetTitle` (`@/components/ui/sheet`)
- `Tooltip`, `TooltipTrigger`, `TooltipContent` (`@/components/ui/tooltip`)
- `ScrollArea` (`@/components/ui/scroll-area`)
- `Spinner` (`@/components/ui/spinner`)
- `Skeleton` (`@/components/ui/skeleton`)
- `notification` (`@/utils/notificationUtils` -> `sonner`)
- `cn` (`@/lib/utils`)
- Existing authentication state (`state.auth.user`) from Redux.

---

## 9. Manual Route Integration Example

To add Viber to your application routing, import `ViberPage` and attach it to your route definition:

```tsx
import ViberPage from "@/pages/ViberPage";

// In your router configuration (e.g., dashboardRoutes.tsx):
{
  path: "viber",
  element: <ViberPage />,
}
```

