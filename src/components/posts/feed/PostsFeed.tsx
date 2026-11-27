import React from "react";
import { usePostActions } from "@/hooks/posts";
import { PostCard } from "../post/PostCard";
import { PostSkeleton } from "../shared/PostSkeleton";
import { PostEmptyState } from "../shared/PostEmptyState";
import { Spinner } from "@/components/ui/spinner";
import type { Post } from "@/types/posts";

interface PostsFeedProps {
  posts: Post[];
  isLoading?: boolean;
  isFetchingMore?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onRefresh?: () => void;
}

export const PostsFeed: React.FC<PostsFeedProps> = ({
  posts,
  isLoading = false,
  isFetchingMore = false,
  hasMore = false,
  onLoadMore,
  onRefresh,
}) => {
  const {
    toggleLike,
    toggleSave,
    toggleFollow,
    sharePost,
    showComments,
    viewMediaLightbox,
    showMoreOptions,
  } = usePostActions();

  if (isLoading && posts.length === 0) {
    return (
      <div className="w-full max-w-xl mx-auto py-4">
        {[1, 2, 3].map((i) => (
          <PostSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (posts.length === 0) {
    return <PostEmptyState onRefresh={onRefresh} />;
  }

  return (
    <div className="w-full max-w-xl mx-auto py-4 px-2 sm:px-0">
      {posts.map((post) => (
        <PostCard
          key={post.id}
          post={post}
          onLikeToggle={() => toggleLike(post)}
          onSaveToggle={() => toggleSave(post)}
          onFollowToggle={() =>
            toggleFollow(post.author.id, post.author.isFollowing)
          }
          onCommentClick={() => showComments(post.id)}
          onShareClick={() => sharePost(post)}
          onMoreClick={() => showMoreOptions(post)}
          onMediaClick={(url, name) => viewMediaLightbox(url, name)}
        />
      ))}

      {/* Infinite scroll loader / trigger */}
      {hasMore && (
        <div className="flex justify-center py-6">
          <button
            type="button"
            onClick={onLoadMore}
            disabled={isFetchingMore}
            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold text-muted-foreground hover:text-foreground rounded-full bg-muted/50 hover:bg-muted transition-colors"
          >
            {isFetchingMore ? (
              <>
                <Spinner className="size-4 animate-spin text-primary" />
                Loading more posts...
              </>
            ) : (
              "Load more posts"
            )}
          </button>
        </div>
      )}
    </div>
  );
};

