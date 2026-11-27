import React, { useState } from "react";
import { Play, Pause } from "lucide-react";
import { useVideoPlayback } from "@/hooks/viber";
import { ViberReelLoader } from "./ViberReelLoader";
import { ViberDoubleTapHeart } from "../shared/ViberDoubleTapHeart";
import { ViberVolumeIndicator } from "../shared/ViberVolumeIndicator";

interface ViberReelVideoProps {
  videoUrl: string;
  thumbnailUrl: string;
  isActive: boolean;
  onDoubleTap?: () => void;
  onProgressUpdate?: (progress: number) => void;
}

export const ViberReelVideo: React.FC<ViberReelVideoProps> = ({
  videoUrl,
  thumbnailUrl,
  isActive,
  onDoubleTap,
  onProgressUpdate,
}) => {
  const [showHeart, setShowHeart] = useState(false);
  const [hasError, setHasError] = useState(false);

  const handleDoubleTap = () => {
    setShowHeart(true);
    onDoubleTap?.();
    setTimeout(() => setShowHeart(false), 800);
  };

  const {
    videoRef,
    isBuffering,
    isMuted,
    isPlaying,
    showPlayIcon,
    showVolumePopup,
    handleTimeUpdate,
    handleWaiting,
    handlePlaying,
    handleLoadedMetadata,
    handleVideoClick,
  } = useVideoPlayback({
    isActive,
    videoUrl,
    onDoubleTap: handleDoubleTap,
  });

  return (
    <div
      onClick={handleVideoClick}
      className="relative h-full w-full select-none cursor-pointer overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Fallback thumbnail / poster while video loads or on error */}
      {(!isActive || hasError) && (
        <img
          src={thumbnailUrl}
          alt="Reel preview"
          className="absolute inset-0 size-full object-cover filter blur-[1px]"
        />
      )}

      {/* Main video element */}
      <video
        ref={videoRef}
        src={videoUrl}
        poster={thumbnailUrl}
        playsInline
        loop
        preload={isActive ? "auto" : "metadata"}
        onTimeUpdate={() => {
          handleTimeUpdate();
          if (videoRef.current && onProgressUpdate) {
            const current = videoRef.current.currentTime;
            const dur = videoRef.current.duration;
            if (dur) onProgressUpdate((current / dur) * 100);
          }
        }}
        onWaiting={handleWaiting}
        onPlaying={handlePlaying}
        onLoadedMetadata={handleLoadedMetadata}
        onError={() => setHasError(true)}
        className="size-full object-cover transition-opacity duration-300"
      />

      {/* Subtle top/bottom dark gradients for readable overlays */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/60 via-black/20 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />

      {/* Transient Play/Pause indicator icon */}
      {showPlayIcon && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
          <div className="flex size-18 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md shadow-2xl animate-in zoom-in-50 fade-in duration-200">
            {isPlaying ? (
              <Play className="size-9 fill-white ml-1" />
            ) : (
              <Pause className="size-9 fill-white" />
            )}
          </div>
        </div>
      )}

      {/* Double tap heart pop */}
      <ViberDoubleTapHeart show={showHeart} />

      {/* Volume HUD indicator */}
      <ViberVolumeIndicator show={showVolumePopup} isMuted={isMuted} />

      {/* Buffering Spinner */}
      <ViberReelLoader show={isBuffering && isActive} />
    </div>
  );
};

