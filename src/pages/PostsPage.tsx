import React from "react";
import { usePostsFeed, useCreatePost } from "@/hooks/posts";
import {
  PostsHeader,
  PostsFeed,
  PostCommentsDrawer,
  PostComposerModal,
  PostMediaViewer,
  PostShareModal,
  PostMoreOptionsModal,
} from "@/components/posts";

export const PostsPage: React.FC = () => {
  const {
    posts,
    feedFilter,
    isLoading,
    isFetchingMore,
    hasMore,
    changeFilter,
    fetchMore,
    refreshPosts,
  } = usePostsFeed();

  const { openComposerModal } = useCreatePost();

  return (
    <div className="flex h-full w-full flex-1 flex-col overflow-y-auto bg-background text-foreground scroll-smooth">
      {/* Sticky header with category tabs & create post button */}
      <PostsHeader
        currentFilter={feedFilter}
        onFilterChange={changeFilter}
        onCreateClick={openComposerModal}
      />

      {/* Main posts stream */}
      <main className="flex-1 min-h-0 w-full">
        <PostsFeed
          posts={posts}
          isLoading={isLoading}
          isFetchingMore={isFetchingMore}
          hasMore={hasMore}
          onLoadMore={fetchMore}
          onRefresh={refreshPosts}
        />
      </main>

      {/* Global Modals & Drawers */}
      <PostCommentsDrawer />
      <PostComposerModal />
      <PostMediaViewer />
      <PostShareModal />
      <PostMoreOptionsModal />
    </div>
  );
};

export default PostsPage;

