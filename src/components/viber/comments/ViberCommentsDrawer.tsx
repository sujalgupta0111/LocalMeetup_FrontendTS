import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { closeCommentsDrawer } from "@/store/slices/viberSlice";
import { useReelComments } from "@/hooks/viber";
import { useIsMobile } from "@/hooks/use-mobile";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { ViberCommentList } from "./ViberCommentList";
import { ViberCommentInput } from "./ViberCommentInput";
import type { ViberComment } from "@/types/viber";

export const ViberCommentsDrawer: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const activeCommentsReelId = useSelector(
    (state: RootState) => state.viber.activeCommentsReelId
  );
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const isMobile = useIsMobile();

  const [replyingTo, setReplyingTo] = useState<ViberComment | null>(null);

  const {
    comments,
    isLoading,
    isSubmitting,
    addComment,
    deleteComment,
    toggleCommentLike,
  } = useReelComments(activeCommentsReelId);

  const isOpen = Boolean(activeCommentsReelId);

  const handleOpenChange = (open: boolean) => {
    if (!open) {
      dispatch(closeCommentsDrawer());
      setReplyingTo(null);
    }
  };

  const handleAddComment = async (content: string) => {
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

        {/* Scrollable list of comments */}
        <div className="flex-1 min-h-0 overflow-hidden py-2">
          <ViberCommentList
            comments={comments}
            isLoading={isLoading}
            currentUserId={currentUser?.id}
            onLikeToggle={toggleCommentLike}
            onDeleteComment={deleteComment}
            onReplyClick={(comment) => setReplyingTo(comment)}
          />
        </div>

        {/* Comment input footer */}
        <div className="shrink-0">
          <ViberCommentInput
            onSubmit={handleAddComment}
            isSubmitting={isSubmitting}
            replyToUsername={replyingTo?.user.username}
            onCancelReply={() => setReplyingTo(null)}
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

