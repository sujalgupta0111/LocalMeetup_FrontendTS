# Posts Module Architecture & Integration Guide

## 1. Overview

The **Posts** module provides an Instagram-style media and article feed for the application. It supports:

- Single and multi-image posts with swipeable carousels and aspect-ratio preservation.
- Long-form blog/article content with read-time estimates, cover images, and expandable full text.
- Common social interactions (like, save, follow, comment, share) with optimistic UI updates.
- Comment drawer with threaded replies and delete functionality.
- Post composer supporting multiple image uploads, presets, hashtag auto-parsing, and blog formatting.
- Image lightbox viewer reusing the project's existing modal infrastructure.
- Zero side effects on the existing Viber module or application routes.

---

## 2. Posts Folder Structure

```
src/
├── api/
│   └── posts/
│       ├── postsEndpoints.ts       # Centralized API endpoints
│       ├── postsTypes.ts           # DTO and API response types
│       ├── postsApi.ts             # API service with automatic mock fallback
│       └── index.ts
│
├── types/
│   └── posts/
│       ├── posts.types.ts          # Core domain models (Post, PostAuthor, etc.)
│       └── index.ts
│
├── mocks/
│   └── posts/
│       ├── mockPosts.ts            # High-res sample media & article datasets
│       ├── mockPostsComments.ts    # Threaded comments dataset
│       ├── mockPostsService.ts     # In-memory mock service with simulated latency
│       └── index.ts
│
├── store/
│   └── slices/
│       ├── postsSlice.ts           # Redux Toolkit state slice
│       └── __tests__/
│           └── postsSlice.test.ts  # Redux reducer test suite
│
├── hooks/
│   └── posts/
│       ├── usePostsFeed.ts         # Feed querying and pagination
│       ├── usePostActions.ts       # Like, save, follow, share, and modal openers
│       ├── usePostComments.ts      # Comment management
│       ├── useCreatePost.ts        # Post composition and publishing
│       └── index.ts
│
├── components/
│   └── posts/
│       ├── feed/
│       │   ├── PostsFeed.tsx       # Feed list container with infinite scroll
│       │   └── PostsHeader.tsx     # Filter tabs (All, Following, Trending, Articles) & "+ Create"
│       ├── post/
│       │   ├── PostCard.tsx        # Instagram-style card layout
│       │   ├── PostHeader.tsx      # Author info, verified badge, location, timestamp
│       │   ├── PostCaption.tsx     # Formatted caption with expandable text & hashtags
│       │   └── BlogPostCard.tsx    # Dedicated card layout for long-form blog articles
│       ├── media/
│       │   ├── PostMediaCarousel.tsx # Multi-image carousel with Embla & dot indicators
│       │   └── PostMediaViewer.tsx   # Lightbox modal integration
│       ├── actions/
│       │   ├── PostActionBar.tsx   # Action icons container
│       │   ├── PostLikeButton.tsx  # Heart button with count
│       │   ├── PostCommentButton.tsx # Comment bubble button
│       │   ├── PostShareButton.tsx # Share / paperplane button
│       │   └── PostSaveButton.tsx  # Bookmark button
│       ├── comments/
│       │   ├── PostCommentsDrawer.tsx # Responsive comments sheet / bottom drawer
│       │   ├── PostCommentItem.tsx    # Single comment row with replies & delete
│       │   └── PostCommentInput.tsx   # Emoji chips & comment input
│       ├── composer/
│       │   └── PostComposerModal.tsx  # Create post dialog with image presets & blog toggle
│       ├── modals/
│       │   ├── PostShareModal.tsx     # Share link dialog with clipboard copy
│       │   └── PostMoreOptionsModal.tsx # Post options (report, unfollow, copy link)
│       ├── shared/
│       │   ├── PostSkeleton.tsx       # Feed loading placeholder
│       │   └── PostEmptyState.tsx     # Empty state graphic
│       └── index.ts
│
└── pages/
    └── PostsPage.tsx               # Main entry point for the Posts module
```

---

## 3. Blog Content Mapping

In accordance with system specifications, blog and article content is rendered natively within the posts feed when `post.isBlog === true`:

- **Blog Title**: Prominently displayed heading.
- **Cover Image**: 16:9 aspect-ratio hero image with zoom-on-hover effect.
- **Reading Time**: Calculated badge (e.g. `6 min read`).
- **Summary**: Concise description with a "Read full article" action.
- **Common Social Actions**: Seamlessly shares the same Like, Comment, Share, and Save actions.

---

## 4. Reused Project Components

- `Carousel`, `CarouselContent`, `CarouselItem`, `CarouselPrevious`, `CarouselNext` (`@/components/ui/carousel`)
- `ImageLightboxModal` (`@/components/mycomponents/vartalap/modals/ImageLightboxModal`)
- `Button` (`@/components/ui/button`)
- `Avatar`, `AvatarImage`, `AvatarFallback` (`@/components/ui/avatar`)
- `Dialog`, `DialogContent`, `DialogHeader`, `DialogTitle` (`@/components/ui/dialog`)
- `Sheet`, `SheetContent`, `SheetHeader`, `SheetTitle` (`@/components/ui/sheet`)
- `Badge` (`@/components/ui/badge`)
- `ScrollArea` (`@/components/ui/scroll-area`)
- `Spinner`, `Skeleton` (`@/components/ui/`)
- `notification` (`@/utils/notificationUtils`)

---

## 5. Integration Snippet

```tsx
import PostsPage from "@/pages/PostsPage";

// In your router configuration (e.g. dashboardRoutes.tsx):
{
  path: "posts",
  element: <PostsPage />,
}
```

