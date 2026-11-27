import React from "react";
import { Heart, Trash2, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { ViberComment } from "@/types/viber";

interface ViberCommentItemProps {
  comment: ViberComment;
  currentUserId?: string;
  onLikeToggle: () => void;
  onDelete?: () => void;
  onReplyClick?: () => void;
}

export const ViberCommentItem: React.FC<ViberCommentItemProps> = ({
  comment,
  currentUserId,
  onLikeToggle,
  onDelete,
  onReplyClick,
}) => {
  const isOwnComment = currentUserId && comment.user.id === currentUserId;

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const formatTime = (isoString: string) => {
    try {
      const date = new Date(isoString);
      const diff = Math.floor((Date.now() - date.getTime()) / 1000);
      if (diff < 60) return "Just now";
      if (diff < 3600) return `${Math.floor(diff / 60)}m`;
      if (diff < 86400) return `${Math.floor(diff / 3600)}h`;
      return `${Math.floor(diff / 86400)}d`;
    } catch {
      return "";
    }
  };

  return (
    <div className="group flex items-start gap-3 py-3 border-b border-border/40 last:border-b-0">
      {/* Avatar */}
      <Avatar size="sm" className="mt-0.5 shrink-0">
        <AvatarImage
          src={comment.user.avatarUrl}
          alt={comment.user.displayName || comment.user.username}
        />
        <AvatarFallback className="text-xs">
          {getInitials(comment.user.displayName || comment.user.username)}
        </AvatarFallback>
      </Avatar>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="text-xs font-bold text-foreground">
            {comment.user.username}
          </span>
          {comment.user.isVerified && (
            <CheckCircle2 className="size-3 fill-sky-500 text-background" />
          )}
          <span className="text-[11px] text-muted-foreground">
            {formatTime(comment.createdAt)}
          </span>
        </div>

        <p className="text-sm text-foreground/90 break-words leading-relaxed">
          {comment.content}
        </p>

        {/* Action row */}
        <div className="flex items-center gap-4 mt-1.5 text-xs text-muted-foreground">
          {onReplyClick && (
            <button
              type="button"
              onClick={onReplyClick}
              className="font-semibold hover:text-foreground"
            >
              Reply
            </button>
          )}

          {isOwnComment && onDelete && (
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
          <div className="mt-2.5 pl-4 border-l-2 border-border/60 space-y-2">
            {comment.replies.map((reply) => (
              <div key={reply.id} className="flex items-start gap-2 text-xs">
                <Avatar size="sm" className="size-5 shrink-0 mt-0.5">
                  <AvatarImage src={reply.user.avatarUrl} />
                  <AvatarFallback className="text-[9px]">
                    {getInitials(reply.user.displayName || reply.user.username)}
                  </AvatarFallback>
                </Avatar>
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

      {/* Like button on the right */}
      <button
        type="button"
        onClick={onLikeToggle}
        className="flex flex-col items-center gap-0.5 text-muted-foreground hover:text-rose-500 transition-colors p-1"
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
    </div>
  );
};

