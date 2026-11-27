import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { closeMoreOptions } from "@/store/slices/postsSlice";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Flag, EyeOff, Copy, UserX } from "lucide-react";
import { notification } from "@/utils/notificationUtils";

export const PostMoreOptionsModal: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const post = useSelector((state: RootState) => state.posts.moreOptionsPost);

  const isOpen = Boolean(post);

  if (!post) return null;

  const handleClose = () => dispatch(closeMoreOptions());

  const handleCopy = async () => {
    const shareUrl = `${window.location.origin}/dashboard/posts?postId=${post.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      notification.success("Post link copied to clipboard");
    } catch {
      notification.error("Failed to copy link");
    }
    handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-xs bg-card border-border p-3 rounded-2xl shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>Post Options</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col divide-y divide-border/40 text-sm">
          <button
            type="button"
            onClick={() => {
              notification.info("Report submitted for review.");
              handleClose();
            }}
            className="flex items-center gap-3 px-4 py-3 text-destructive font-semibold hover:bg-muted/50 rounded-xl transition-colors text-left"
          >
            <Flag className="size-4.5" />
            Report Post
          </button>

          <button
            type="button"
            onClick={() => {
              notification.info("You will see fewer posts from this account.");
              handleClose();
            }}
            className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-muted/50 rounded-xl transition-colors text-left"
          >
            <EyeOff className="size-4.5 text-muted-foreground" />
            Not Interested
          </button>

          <button
            type="button"
            onClick={() => {
              notification.info(`Unfollowed @${post.author.username}`);
              handleClose();
            }}
            className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-muted/50 rounded-xl transition-colors text-left"
          >
            <UserX className="size-4.5 text-muted-foreground" />
            Unfollow @{post.author.username}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-muted/50 rounded-xl transition-colors text-left"
          >
            <Copy className="size-4.5 text-muted-foreground" />
            Copy Link
          </button>

          <button
            type="button"
            onClick={handleClose}
            className="px-4 py-3 text-center text-muted-foreground font-semibold hover:text-foreground hover:bg-muted/50 rounded-xl transition-colors"
          >
            Cancel
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

