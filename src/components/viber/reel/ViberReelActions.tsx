import React from "react";
import { MoreVertical } from "lucide-react";
import { ViberCreatorAvatar } from "../creator/ViberCreatorAvatar";
import { ViberLikeButton } from "../actions/ViberLikeButton";
import { ViberCommentButton } from "../actions/ViberCommentButton";
import { ViberSaveButton } from "../actions/ViberSaveButton";
import { ViberShareButton } from "../actions/ViberShareButton";
import { ViberIconButton } from "../shared/ViberIconButton";
import type { ViberReel } from "@/types/viber";

interface ViberReelActionsProps {
  reel: ViberReel;
  isPlaying?: boolean;
  onLikeToggle: () => void;
  onSaveToggle: () => void;
  onFollowToggle: () => void;
  onCommentClick: () => void;
  onShareClick: () => void;
  onMoreClick: () => void;
}

export const ViberReelActions: React.FC<ViberReelActionsProps> = ({
  reel,
  isPlaying = true,
  onLikeToggle,
  onSaveToggle,
  onFollowToggle,
  onCommentClick,
  onShareClick,
  onMoreClick,
}) => {
  return (
    <div className="absolute right-3 bottom-8 z-20 flex flex-col items-center gap-4.5 pointer-events-auto">
      {/* Creator avatar with follow '+' */}
      <ViberCreatorAvatar
        creator={reel.creator}
        showFollowBadge={!reel.creator.isFollowing}
        onFollowToggle={onFollowToggle}
        size="default"
      />

      {/* Like */}
      <ViberLikeButton
        isLiked={reel.isLiked}
        likesCount={reel.likesCount}
        onToggle={onLikeToggle}
      />

      {/* Comment */}
      <ViberCommentButton
        commentsCount={reel.commentsCount}
        onClick={onCommentClick}
      />

      {/* Save */}
      <ViberSaveButton
        isSaved={reel.isSaved}
        savesCount={reel.savesCount}
        onToggle={onSaveToggle}
      />

      {/* Share */}
      <ViberShareButton
        sharesCount={reel.sharesCount}
        onClick={onShareClick}
      />

      {/* More Options */}
      <ViberIconButton
        icon={<MoreVertical className="size-5 text-white" />}
        tooltip="More options"
        onClick={onMoreClick}
        aria-label="More options"
      />

      {/* Rotating music disc */}
      {reel.audio && (
        <div className="relative mt-1 flex size-10 items-center justify-center rounded-full border-2 border-white/40 bg-black/60 shadow-lg overflow-hidden">
          <img
            src={reel.audio.coverUrl || reel.thumbnailUrl}
            alt={reel.audio.title}
            className={`size-full object-cover rounded-full ${
              isPlaying ? "animate-spin [animation-duration:4s]" : ""
            }`}
          />
          <div className="absolute size-2.5 rounded-full bg-slate-900 border border-white" />
        </div>
      )}
    </div>
  );
};

