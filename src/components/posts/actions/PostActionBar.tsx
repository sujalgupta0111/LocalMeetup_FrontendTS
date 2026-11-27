import React from "react";
import { PostLikeButton } from "./PostLikeButton";
import { PostCommentButton } from "./PostCommentButton";
import { PostShareButton } from "./PostShareButton";
import { PostSaveButton } from "./PostSaveButton";
import type { Post } from "@/types/posts";

interface PostActionBarProps {
  post: Post;
  onLikeToggle: () => void;
  onSaveToggle: () => void;
  onCommentClick: () => void;
  onShareClick: () => void;
}

export const PostActionBar: React.FC<PostActionBarProps> = ({
  post,
  onLikeToggle,
  onSaveToggle,
  onCommentClick,
  onShareClick,
}) => {
  return (
    <div className="flex items-center justify-between px-4 pt-3 pb-1">
      {/* Left Action icons: Like, Comment, Share */}
      <div className="flex items-center gap-3">
        <PostLikeButton
          isLiked={post.isLiked}
          likesCount={post.likesCount}
          onToggle={onLikeToggle}
        />
        <PostCommentButton
          commentsCount={post.commentsCount}
          onClick={onCommentClick}
        />
        <PostShareButton
          sharesCount={post.sharesCount}
          onClick={onShareClick}
        />
      </div>

      {/* Right Action icon: Save */}
      <div>
        <PostSaveButton
          isSaved={post.isSaved}
          onToggle={onSaveToggle}
        />
      </div>
    </div>
  );
};

