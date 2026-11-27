import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { closeShareModal } from "@/store/slices/viberSlice";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Copy, Check, Share2 } from "lucide-react";
import { notification } from "@/utils/notificationUtils";

export const ViberShareModal: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const reel = useSelector((state: RootState) => state.viber.shareModalReel);
  const [copied, setCopied] = useState(false);

  const isOpen = Boolean(reel);

  if (!reel) return null;

  const shareUrl = `${window.location.origin}/dashboard/viber?reelId=${reel.id}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      notification.success("Reel link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      notification.error("Failed to copy link");
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `${reel.creator.displayName} on Viber`,
          text: reel.caption,
          url: shareUrl,
        });
        dispatch(closeShareModal());
      } catch (err: unknown) {
        if ((err as Error)?.name !== "AbortError") {
          console.error(err);
        }
      }
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && dispatch(closeShareModal())}>
      <DialogContent className="sm:max-w-md bg-card border-border p-6 rounded-2xl shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-foreground">
            Share Reel
          </DialogTitle>
        </DialogHeader>

        {/* Reel summary preview */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-muted/50 border border-border/50 my-2">
          <img
            src={reel.thumbnailUrl}
            alt="Reel thumbnail"
            className="size-14 rounded-lg object-cover shrink-0"
          />
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-foreground">
              @{reel.creator.username}
            </p>
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {reel.caption}
            </p>
          </div>
        </div>

        {/* Copy link section */}
        <div className="flex items-center gap-2 mt-2">
          <input
            type="text"
            readOnly
            value={shareUrl}
            className="flex-1 rounded-xl bg-muted border border-input-border/60 px-3.5 py-2 text-xs text-foreground truncate focus:outline-none"
          />
          <Button
            type="button"
            size="sm"
            onClick={handleCopy}
            className="rounded-xl gap-1.5 shrink-0"
          >
            {copied ? (
              <>
                <Check className="size-4 text-emerald-400" />
                Copied
              </>
            ) : (
              <>
                <Copy className="size-4" />
                Copy Link
              </>
            )}
          </Button>
        </div>

        {/* Native share button if supported */}
        {typeof navigator !== "undefined" && typeof navigator.share === "function" && (
          <Button
            variant="outline"
            onClick={handleNativeShare}
            className="w-full mt-3 gap-2 rounded-xl border-border hover:bg-muted"
          >
            <Share2 className="size-4 text-primary" />
            Share via System...
          </Button>
        )}
      </DialogContent>
    </Dialog>
  );
};

