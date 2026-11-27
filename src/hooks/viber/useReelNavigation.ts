import { useCallback, useEffect, useRef } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import {
  setActiveIndex,
  togglePlayPause,
  toggleMute,
  optimisticToggleLike,
} from "@/store/slices/viberSlice";

interface UseReelNavigationProps {
  containerRef?: React.RefObject<HTMLDivElement | null>;
  onLoadMore?: () => void;
}

export const useReelNavigation = ({
  containerRef,
  onLoadMore,
}: UseReelNavigationProps = {}) => {
  const dispatch = useDispatch<AppDispatch>();
  const { reels, activeIndex } = useSelector(
    (state: RootState) => state.viber
  );

  const lastWheelTimeRef = useRef<number>(0);
  const touchStartYRef = useRef<number>(0);
  const touchEndYRef = useRef<number>(0);

  const total = reels.length;

  const navigateToIndex = useCallback(
    (index: number) => {
      if (index >= 0 && index < total) {
        dispatch(setActiveIndex(index));

        // Scroll snap container into view if available
        if (containerRef?.current) {
          const itemHeight = containerRef.current.clientHeight;
          containerRef.current.scrollTo({
            top: index * itemHeight,
            behavior: "smooth",
          });
        }

        // Trigger load more when approaching the end
        if (index >= total - 2 && onLoadMore) {
          onLoadMore();
        }
      }
    },
    [dispatch, total, containerRef, onLoadMore]
  );

  const goToNext = useCallback(() => {
    if (activeIndex < total - 1) {
      navigateToIndex(activeIndex + 1);
    }
  }, [activeIndex, total, navigateToIndex]);

  const goToPrev = useCallback(() => {
    if (activeIndex > 0) {
      navigateToIndex(activeIndex - 1);
    }
  }, [activeIndex, navigateToIndex]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input or textarea
      const target = e.target as HTMLElement;
      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      switch (e.key) {
        case "ArrowDown":
        case "j":
        case "J":
          e.preventDefault();
          goToNext();
          break;
        case "ArrowUp":
        case "k":
        case "K":
          e.preventDefault();
          goToPrev();
          break;
        case " ":
          e.preventDefault();
          dispatch(togglePlayPause());
          break;
        case "m":
        case "M":
          e.preventDefault();
          dispatch(toggleMute());
          break;
        case "l":
        case "L": {
          e.preventDefault();
          const currentReel = reels[activeIndex];
          if (currentReel) {
            dispatch(optimisticToggleLike(currentReel.id));
          }
          break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goToNext, goToPrev, dispatch, reels, activeIndex]);

  // Mouse wheel throttling
  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      const now = Date.now();
      const WHEEL_COOLDOWN = 500; // ms
      const DELTA_THRESHOLD = 30;

      if (now - lastWheelTimeRef.current < WHEEL_COOLDOWN) {
        return;
      }

      if (Math.abs(e.deltaY) > DELTA_THRESHOLD) {
        lastWheelTimeRef.current = now;
        if (e.deltaY > 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }
    },
    [goToNext, goToPrev]
  );

  // Touch handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartYRef.current = e.touches[0].clientY;
  }, []);

  const handleTouchEnd = useCallback(
    (e: React.TouchEvent) => {
      touchEndYRef.current = e.changedTouches[0].clientY;
      const deltaY = touchStartYRef.current - touchEndYRef.current;
      const SWIPE_THRESHOLD = 50;

      if (Math.abs(deltaY) > SWIPE_THRESHOLD) {
        if (deltaY > 0) {
          goToNext();
        } else {
          goToPrev();
        }
      }
    },
    [goToNext, goToPrev]
  );

  return {
    activeIndex,
    total,
    goToNext,
    goToPrev,
    navigateToIndex,
    handleWheel,
    handleTouchStart,
    handleTouchEnd,
  };
};

