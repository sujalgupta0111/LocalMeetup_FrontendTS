import React, { useState } from "react";
import { BookOpen, Clock, ArrowRight } from "lucide-react";
import { PostHeader } from "./PostHeader";
import { PostActionBar } from "../actions/PostActionBar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Post } from "@/types/posts";

interface BlogPostCardProps {
  post: Post;
  onLikeToggle: () => void;
  onSaveToggle: () => void;
  onFollowToggle?: () => void;
  onCommentClick: () => void;
  onShareClick: () => void;
  onMoreClick?: () => void;
  onImageClick?: (url: string, name?: string) => void;
}

export const BlogPostCard: React.FC<BlogPostCardProps> = ({
  post,
  onLikeToggle,
  onSaveToggle,
  onFollowToggle,
  onCommentClick,
  onShareClick,
  onMoreClick,
  onImageClick,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const metadata = post.blogMetadata;

  return (
    <article className="w-full max-w-xl mx-auto rounded-2xl bg-card border border-border shadow-sm overflow-hidden mb-6 transition-all hover:border-primary/30">
      {/* Author header */}
      <PostHeader
        author={post.author}
        location={post.location}
        createdAt={post.createdAt}
        onFollowToggle={onFollowToggle}
        onMoreClick={onMoreClick}
      />

      {/* Cover image */}
      {metadata?.coverImageUrl && (
        <div
          className="relative w-full aspect-[16/9] bg-muted overflow-hidden cursor-pointer group"
          onClick={() =>
            onImageClick?.(metadata.coverImageUrl!, metadata.title)
          }
        >
          <img
            src={metadata.coverImageUrl}
            alt={metadata.title}
            loading="lazy"
            className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute top-3 left-3 flex items-center gap-2">
            <Badge className="bg-primary/90 text-primary-foreground backdrop-blur-md gap-1">
              <BookOpen className="size-3" />
              Article
            </Badge>
            {metadata.readTimeMinutes && (
              <Badge variant="secondary" className="bg-black/60 text-white backdrop-blur-md gap-1">
                <Clock className="size-3" />
                {metadata.readTimeMinutes} min read
              </Badge>
            )}
          </div>
        </div>
      )}

      {/* Blog Title & Summary */}
      <div className="p-4 space-y-2">
        <h3 className="text-lg font-bold text-foreground leading-snug hover:text-primary transition-colors cursor-pointer">
          {metadata?.title || post.caption}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed">
          {metadata?.summary || post.caption}
        </p>

        {/* Read more expansion */}
        {post.caption && post.caption !== metadata?.summary && (
          <div className="pt-1">
            {isExpanded && (
              <p className="text-sm text-foreground/90 mt-2 p-3 rounded-xl bg-muted/40 border border-border/40 whitespace-pre-line leading-relaxed">
                {post.caption}
              </p>
            )}
            <Button
              type="button"
              variant="link"
              size="xs"
              onClick={() => setIsExpanded(!isExpanded)}
              className="p-0 text-primary font-semibold gap-1"
            >
              {isExpanded ? "Collapse article" : "Read full article"}
              <ArrowRight className="size-3" />
            </Button>
          </div>
        )}
      </div>

      {/* Common social actions */}
      <PostActionBar
        post={post}
        onLikeToggle={onLikeToggle}
        onSaveToggle={onSaveToggle}
        onCommentClick={onCommentClick}
        onShareClick={onShareClick}
      />

      {/* Likes counter & comments preview */}
      <div className="px-4 pb-3 pt-1">
        <span className="text-xs font-bold text-foreground block">
          {post.likesCount.toLocaleString()} likes
        </span>
        {post.commentsCount > 0 && (
          <button
            type="button"
            onClick={onCommentClick}
            className="text-xs text-muted-foreground hover:text-foreground mt-1"
          >
            View all {post.commentsCount} comments
          </button>
        )}
      </div>
    </article>
  );
};

