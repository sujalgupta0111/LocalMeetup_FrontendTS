import React from "react";
import { PostHeader } from "./PostHeader";
import { PostMediaCarousel } from "../media/PostMediaCarousel";
import { PostActionBar } from "../actions/PostActionBar";
import { PostCaption } from "./PostCaption";
import { BlogPostCard } from "./BlogPostCard";
import type { Post } from "@/types/posts";

interface PostCardProps {
  post: Post;
  onLikeToggle: () => void;
  onSaveToggle: () => void;
  onFollowToggle?: () => void;
  onCommentClick: () => void;
  onShareClick: () => void;
  onMoreClick?: () => void;
  onMediaClick?: (url: string, altText?: string) => void;
}

export const PostCard: React.FC<PostCardProps> = ({
  post,
  onLikeToggle,
  onSaveToggle,
  onFollowToggle,
  onCommentClick,
  onShareClick,
  onMoreClick,
  onMediaClick,
}) => {
  // If post is explicitly a blog article, delegate to BlogPostCard
  if (post.isBlog) {
    return (
      <BlogPostCard
        post={post}
        onLikeToggle={onLikeToggle}
        onSaveToggle={onSaveToggle}
        onFollowToggle={onFollowToggle}
        onCommentClick={onCommentClick}
        onShareClick={onShareClick}
        onMoreClick={onMoreClick}
        onImageClick={onMediaClick}
      />
    );
  }

  return (
    <article className="w-full max-w-xl mx-auto rounded-2xl bg-card border border-border shadow-sm overflow-hidden mb-6">
      {/* Header */}
      <PostHeader
        author={post.author}
        location={post.location}
        createdAt={post.createdAt}
        onFollowToggle={onFollowToggle}
        onMoreClick={onMoreClick}
      />

      {/* Media Carousel */}
      <PostMediaCarousel
        media={post.media}
        onMediaClick={onMediaClick}
      />

      {/* Action Bar */}
      <PostActionBar
        post={post}
        onLikeToggle={onLikeToggle}
        onSaveToggle={onSaveToggle}
        onCommentClick={onCommentClick}
        onShareClick={onShareClick}
      />

      {/* Likes Count */}
      <div className="px-4 pt-1">
        <span className="text-xs font-bold text-foreground">
          {post.likesCount.toLocaleString()} likes
        </span>
      </div>

      {/* Caption & Comments preview */}
      <PostCaption
        author={post.author}
        caption={post.caption}
        tags={post.tags}
        commentsCount={post.commentsCount}
        onCommentsClick={onCommentClick}
      />
    </article>
  );
};

