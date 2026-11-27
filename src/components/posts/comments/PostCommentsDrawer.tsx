import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { closeCommentsDrawer } from "@/store/slices/postsSlice";
import { usePostComments } from "@/hooks/posts";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Skeleton } from "@/components/ui/skeleton";
import { MessageSquareDashed } from "lucide-react";
import { PostCommentItem } from "./PostCommentItem";
import { PostCommentInput } from "./PostCommentInput";
import type { PostComment } from "@/types/posts";

export const PostCommentsDrawer: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const activePostId = useSelector(
    (state: RootState) => state.posts.activeCommentsPostId
  );
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const isMobile = useIsMobile();

  const [replyingTo, setReplyingTo] = useState<PostComment | null>(null);

  const {
    comments,
    isLoading,
    isSubmitting,
    addComment,
    deleteComment,
  } = usePostComments(activePostId);

  const isOpen = Boolean(activePostId);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      dispatch(closeCommentsDrawer());
      setReplyingTo(null);
    }
  };

  const handleAdd = async (content: string) => {
    await addComment(content, replyingTo?.id);
    setReplyingTo(null);
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side={isMobile ? "bottom" : "right"}
        className={
          isMobile
            ? "h-[75vh] max-h-[85vh] rounded-t-2xl p-0 flex flex-col bg-card"
            : "sm:max-w-md w-full p-0 flex flex-col bg-card h-full"
        }
      >
        <SheetHeader className="px-5 py-4 border-b border-border shrink-0">
          <SheetTitle className="text-base font-bold text-foreground">
            Comments{" "}
            {comments.length > 0 && (
              <span className="text-sm font-normal text-muted-foreground ml-1">
                ({comments.length})
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        {/* Comment list */}
        <div className="flex-1 min-h-0 overflow-hidden py-2">
          {isLoading ? (
            <div className="flex flex-col gap-4 p-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-start gap-3">
                  <Skeleton className="size-8 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3 w-24" />
                    <Skeleton className="h-4 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : comments.length === 0 ? (
            <div className="flex h-64 flex-col items-center justify-center p-6 text-center text-muted-foreground">
              <MessageSquareDashed className="size-12 stroke-[1.2] text-muted-foreground/50 mb-2" />
              <p className="font-semibold text-foreground text-sm">
                No comments yet
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Start the conversation by sharing a thought.
              </p>
            </div>
          ) : (
            <ScrollArea className="h-full px-4">
              <div className="divide-y divide-border/20">
                {comments.map((comment) => (
                  <PostCommentItem
                    key={comment.id}
                    comment={comment}
                    currentUserId={currentUser?.id}
                    onDelete={() => deleteComment(comment.id)}
                    onReplyClick={() => setReplyingTo(comment)}
                  />
                ))}
              </div>
            </ScrollArea>
          )}
        </div>

        {/* Comment Input */}
        <div className="shrink-0">
          <PostCommentInput
            onSubmit={handleAdd}
            isSubmitting={isSubmitting}
            replyToUsername={replyingTo?.user.username}
            onCancelReply={() => setReplyingTo(null)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

