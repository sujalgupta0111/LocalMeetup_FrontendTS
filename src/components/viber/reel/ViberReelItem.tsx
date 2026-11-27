import React, { useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { toggleMute } from "@/store/slices/viberSlice";
import { useReelActions } from "@/hooks/viber";
import { ViberReelVideo } from "./ViberReelVideo";
import { ViberReelActions } from "./ViberReelActions";
import { ViberReelCaption } from "./ViberReelCaption";
import { ViberReelProgress } from "./ViberReelProgress";
import type { ViberReel } from "@/types/viber";

interface ViberReelItemProps {
  reel: ViberReel;
  isActive: boolean;
  onDoubleTapLike?: () => void;
}

export const ViberReelItem: React.FC<ViberReelItemProps> = ({
  reel,
  isActive,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const isMuted = useSelector((state: RootState) => state.viber.isMuted);
  const isPlaying = useSelector((state: RootState) => state.viber.isPlaying);
  const [progress, setProgress] = useState(0);

  const {
    toggleLike,
    toggleSave,
    toggleFollow,
    shareReel,
    showComments,
    showMoreOptions,
  } = useReelActions();

  return (
    <div
      data-reel-id={reel.id}
      className="relative h-full w-full max-w-[440px] max-h-[820px] aspect-[9/16] overflow-hidden rounded-2xl bg-black shadow-2xl border border-white/5 scroll-snap-align-start shrink-0 select-none"
    >
      {/* Video stream */}
      <ViberReelVideo
        videoUrl={reel.videoUrl}
        thumbnailUrl={reel.thumbnailUrl}
        isActive={isActive}
        onDoubleTap={() => toggleLike(reel)}
        onProgressUpdate={setProgress}
      />

      {/* Top sound toggle button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          dispatch(toggleMute());
        }}
        className="absolute top-4 right-4 z-20 flex size-9 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur-md border border-white/10 hover:bg-black/60 transition-colors"
        title={isMuted ? "Unmute (M)" : "Mute (M)"}
        aria-label={isMuted ? "Unmute sound" : "Mute sound"}
      >
        {isMuted ? (
          <VolumeX className="size-4.5" />
        ) : (
          <Volume2 className="size-4.5 text-primary" />
        )}
      </button>

      {/* Floating right action column */}
      <ViberReelActions
        reel={reel}
        isPlaying={isActive && isPlaying}
        onLikeToggle={() => toggleLike(reel)}
        onSaveToggle={() => toggleSave(reel)}
        onFollowToggle={() =>
          toggleFollow(reel.creator.id, reel.creator.isFollowing)
        }
        onCommentClick={() => showComments(reel.id)}
        onShareClick={() => shareReel(reel)}
        onMoreClick={() => showMoreOptions(reel)}
      />

      {/* Bottom left caption & creator info */}
      <ViberReelCaption
        creator={reel.creator}
        caption={reel.caption}
        tags={reel.tags}
        audio={reel.audio}
        onFollowToggle={() =>
          toggleFollow(reel.creator.id, reel.creator.isFollowing)
        }
      />

      {/* Bottom scrubber progress line */}
      <ViberReelProgress progress={progress} />
    </div>
  );
};

