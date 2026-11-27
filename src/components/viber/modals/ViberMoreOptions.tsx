import React from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { closeMoreOptions } from "@/store/slices/viberSlice";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Flag, EyeOff, Copy, UserX } from "lucide-react";
import { notification } from "@/utils/notificationUtils";

export const ViberMoreOptions: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const reel = useSelector((state: RootState) => state.viber.moreOptionsReel);

  const isOpen = Boolean(reel);

  if (!reel) return null;

  const handleClose = () => dispatch(closeMoreOptions());

  const handleCopyLink = async () => {
    const shareUrl = `${window.location.origin}/dashboard/viber?reelId=${reel.id}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      notification.success("Reel link copied to clipboard");
    } catch {
      notification.error("Failed to copy link");
    }
    handleClose();
  };

  const handleReport = () => {
    notification.info("Thank you. This report has been submitted for review.");
    handleClose();
  };

  const handleNotInterested = () => {
    notification.info("You'll see fewer reels like this.");
    handleClose();
  };

  const handleMuteCreator = () => {
    notification.info(`Muted @${reel.creator.username}`);
    handleClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-xs bg-card border-border p-3 rounded-2xl shadow-2xl">
        <DialogHeader className="sr-only">
          <DialogTitle>More Options</DialogTitle>
        </DialogHeader>

        <div className="flex flex-col divide-y divide-border/40 text-sm">
          <button
            type="button"
            onClick={handleReport}
            className="flex items-center gap-3 px-4 py-3 text-destructive font-semibold hover:bg-muted/50 rounded-xl transition-colors text-left"
          >
            <Flag className="size-4.5" />
            Report Reel
          </button>

          <button
            type="button"
            onClick={handleNotInterested}
            className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-muted/50 rounded-xl transition-colors text-left"
          >
            <EyeOff className="size-4.5 text-muted-foreground" />
            Not Interested
          </button>

          <button
            type="button"
            onClick={handleMuteCreator}
            className="flex items-center gap-3 px-4 py-3 text-foreground hover:bg-muted/50 rounded-xl transition-colors text-left"
          >
            <UserX className="size-4.5 text-muted-foreground" />
            Mute @{reel.creator.username}
          </button>

          <button
            type="button"
            onClick={handleCopyLink}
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

