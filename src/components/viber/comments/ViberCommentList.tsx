import React from "react";
import { MessageSquareDashed } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { ViberCommentItem } from "./ViberCommentItem";
import type { ViberComment } from "@/types/viber";

interface ViberCommentListProps {
  comments: ViberComment[];
  isLoading?: boolean;
  currentUserId?: string;
  onLikeToggle: (commentId: string) => void;
  onDeleteComment: (commentId: string) => void;
  onReplyClick: (comment: ViberComment) => void;
}

export const ViberCommentList: React.FC<ViberCommentListProps> = ({
  comments,
  isLoading = false,
  currentUserId,
  onLikeToggle,
  onDeleteComment,
  onReplyClick,
}) => {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4 p-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-start gap-3">
            <Skeleton className="size-8 rounded-full" />
            <div className="flex-1 space-y-2">
              <Skeleton className="h-3.5 w-24 rounded" />
              <Skeleton className="h-4 w-full rounded" />
              <Skeleton className="h-3 w-16 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (comments.length === 0) {
    return (
      <div className="flex h-64 flex-col items-center justify-center p-6 text-center text-muted-foreground">
        <MessageSquareDashed className="size-12 stroke-[1.2] text-muted-foreground/50 mb-2" />
        <p className="font-semibold text-foreground text-sm">No comments yet</p>
        <p className="text-xs text-muted-foreground mt-1">
          Be the first to share your thoughts on this reel!
        </p>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full px-4">
      <div className="divide-y divide-border/20">
        {comments.map((comment) => (
          <ViberCommentItem
            key={comment.id}
            comment={comment}
            currentUserId={currentUserId}
            onLikeToggle={() => onLikeToggle(comment.id)}
            onDelete={() => onDeleteComment(comment.id)}
            onReplyClick={() => onReplyClick(comment)}
          />
        ))}
      </div>
    </ScrollArea>
  );
};

