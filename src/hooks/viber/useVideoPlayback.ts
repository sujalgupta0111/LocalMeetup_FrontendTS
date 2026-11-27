import { useRef, useState, useEffect, useCallback } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import {
  togglePlayPause,
  toggleMute,
  setMuted,
  setIsPlaying,
} from "@/store/slices/viberSlice";

interface UseVideoPlaybackProps {
  isActive: boolean;
  videoUrl: string;
  onDoubleTap?: () => void;
}

export const useVideoPlayback = ({
  isActive,
  onDoubleTap,
}: UseVideoPlaybackProps) => {
  const dispatch = useDispatch<AppDispatch>();
  const isMuted = useSelector((state: RootState) => state.viber.isMuted);
  const isPlayingGlobal = useSelector(
    (state: RootState) => state.viber.isPlaying
  );

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isBuffering, setIsBuffering] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const [showPlayIcon, setShowPlayIcon] = useState(false);
  const [showVolumePopup, setShowVolumePopup] = useState(false);
  const lastTapRef = useRef<number>(0);
  const playIconTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Playback control
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = isMuted;

    if (isActive && isPlayingGlobal) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch((err) => {
          // If browser blocked unmuted autoplay, mute and retry
          if (err.name === "NotAllowedError" && !video.muted) {
            dispatch(setMuted(true));
            video.muted = true;
            video.play().catch(() => {
              dispatch(setIsPlaying(false));
            });
          } else {
            dispatch(setIsPlaying(false));
          }
        });
      }
    } else {
      video.pause();
    }
  }, [isActive, isPlayingGlobal, isMuted, dispatch]);

  // Keep volume/muted synced
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.muted = isMuted;
    }
  }, [isMuted]);

  // Track progress and buffering
  const handleTimeUpdate = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    setCurrentTime(video.currentTime);
    if (video.duration) {
      setDuration(video.duration);
      setProgress((video.currentTime / video.duration) * 100);
    }
  }, []);

  const handleWaiting = useCallback(() => setIsBuffering(true), []);
  const handlePlaying = useCallback(() => setIsBuffering(false), []);
  const handleLoadedMetadata = useCallback(() => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration || 0);
    }
  }, []);

  // Handle click / tap on video
  const handleVideoClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      const now = Date.now();
      const DOUBLE_TAP_DELAY = 300;

      if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
        // Double tap: Like action
        onDoubleTap?.();
        lastTapRef.current = 0;
      } else {
        // Single tap: toggle play / pause
        lastTapRef.current = now;
        setTimeout(() => {
          if (lastTapRef.current === now) {
            dispatch(togglePlayPause());
            setShowPlayIcon(true);
            if (playIconTimeoutRef.current) {
              clearTimeout(playIconTimeoutRef.current);
            }
            playIconTimeoutRef.current = setTimeout(() => {
              setShowPlayIcon(false);
            }, 650);
          }
        }, DOUBLE_TAP_DELAY);
      }
    },
    [dispatch, onDoubleTap]
  );

  const handleToggleSound = useCallback(
    (e?: React.MouseEvent) => {
      e?.stopPropagation();
      dispatch(toggleMute());
      setShowVolumePopup(true);
      setTimeout(() => setShowVolumePopup(false), 900);
    },
    [dispatch]
  );

  const seek = useCallback((targetPercent: number) => {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    const targetTime = (targetPercent / 100) * video.duration;
    video.currentTime = targetTime;
    setCurrentTime(targetTime);
    setProgress(targetPercent);
  }, []);

  return {
    videoRef,
    isBuffering,
    progress,
    duration,
    currentTime,
    isMuted,
    isPlaying: isPlayingGlobal,
    showPlayIcon,
    showVolumePopup,
    handleTimeUpdate,
    handleWaiting,
    handlePlaying,
    handleLoadedMetadata,
    handleVideoClick,
    handleToggleSound,
    seek,
  };
};

