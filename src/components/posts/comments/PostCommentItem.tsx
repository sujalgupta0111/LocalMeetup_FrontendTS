import React from "react";
import { Heart, Trash2 } from "lucide-react";
import { SocialUserAvatar, VerifiedBadge } from "@/components/shared/social";
import { cn } from "@/lib/utils";
import type { PostComment } from "@/types/posts";

interface PostCommentItemProps {
  comment: PostComment;
  currentUserId?: string;
  onLikeToggle?: () => void;
  onDelete?: () => void;
  onReplyClick?: () => void;
}

export const PostCommentItem: React.FC<PostCommentItemProps> = ({
  comment,
  currentUserId,
  onLikeToggle,
  onDelete,
  onReplyClick,
}) => {
  const isOwn = currentUserId && comment.user.id === currentUserId;

  const formatTime = (isoString: string) => {
    try {
      const diff = Math.floor((Date.now() - new Date(isoString).getTime()) / 1000);
      if (diff < 60) return "just now";
      if (diff < 3600) return `${Math.floor(diff / 60)}m`;
      if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
      return `${Math.floor(diff / 86400)}d`;
    } catch {
      return "";
    }
  };

  return (
    <div className="flex items-start gap-3 py-3 border-b border-border/40 last:border-b-0">
      <SocialUserAvatar
        avatarUrl={comment.user.avatarUrl}
        username={comment.user.username}
        name={comment.user.displayName}
        size="sm"
        className="mt-0.5"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="font-bold text-xs text-foreground">
            {comment.user.username}
          </span>
          {comment.user.isVerified && <VerifiedBadge size="sm" />}
          <span className="text-[11px] text-muted-foreground">
            {formatTime(comment.createdAt)}
          </span>
        </div>

        <p className="text-sm text-foreground/90 break-words leading-relaxed">
          {comment.content}
        </p>

        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
          {onReplyClick && (
            <button
              type="button"
              onClick={onReplyClick}
              className="font-semibold hover:text-foreground"
            >
              Reply
            </button>
          )}

          {isOwn && onDelete && (
            <button
              type="button"
              onClick={onDelete}
              className="flex items-center gap-1 text-destructive hover:underline"
            >
              <Trash2 className="size-3" />
              Delete
            </button>
          )}
        </div>

        {/* Nested replies */}
        {comment.replies && comment.replies.length > 0 && (
          <div className="mt-2.5 pl-3 border-l-2 border-border/60 space-y-2">
            {comment.replies.map((reply) => (
              <div key={reply.id} className="flex items-start gap-2 text-xs">
                <SocialUserAvatar
                  avatarUrl={reply.user.avatarUrl}
                  username={reply.user.username}
                  size="sm"
                  className="size-5 mt-0.5"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1">
                    <span className="font-semibold text-foreground">
                      {reply.user.username}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {formatTime(reply.createdAt)}
                    </span>
                  </div>
                  <p className="text-foreground/80 mt-0.5">{reply.content}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {onLikeToggle && (
        <button
          type="button"
          onClick={onLikeToggle}
          className="flex flex-col items-center gap-0.5 text-muted-foreground hover:text-rose-500 p-1"
          aria-label="Like comment"
        >
          <Heart
            className={cn(
              "size-3.5 transition-transform active:scale-125",
              comment.isLiked && "fill-rose-500 text-rose-500"
            )}
          />
          {comment.likesCount > 0 && (
            <span className="text-[10px] font-medium">{comment.likesCount}</span>
          )}
        </button>
      )}
    </div>
  );
};

