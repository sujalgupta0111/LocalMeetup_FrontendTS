import React, { useRef, useEffect } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "@/store/store";
import { setActiveIndex } from "@/store/slices/viberSlice";
import { useActiveReel, useReelNavigation } from "@/hooks/viber";
import { ViberReelItem } from "./ViberReelItem";
import { ViberEmptyState } from "../shared/ViberEmptyState";
import { Spinner } from "@/components/ui/spinner";
import type { ViberReel } from "@/types/viber";

interface ViberReelFeedProps {
  reels: ViberReel[];
  isLoading?: boolean;
  hasMore?: boolean;
  onLoadMore?: () => void;
  onRefresh?: () => void;
}

export const ViberReelFeed: React.FC<ViberReelFeedProps> = ({
  reels,
  isLoading = false,
  onLoadMore,
  onRefresh,
}) => {
  const dispatch = useDispatch<AppDispatch>();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { activeIndex, totalReels, hasPrev, hasNext } = useActiveReel();

  const {
    goToNext,
    goToPrev,
    handleWheel,
    handleTouchStart,
    handleTouchEnd,
  } = useReelNavigation({
    containerRef,
    onLoadMore,
  });

  // Setup IntersectionObserver to track visible reel
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const reelId = entry.target.getAttribute("data-reel-id");
            const index = reels.findIndex((r) => r.id === reelId);
            if (index !== -1 && index !== activeIndex) {
              dispatch(setActiveIndex(index));
            }
          }
        });
      },
      {
        root: container,
        threshold: 0.65,
      }
    );

    const items = container.querySelectorAll("[data-reel-id]");
    items.forEach((item) => observer.observe(item));

    return () => {
      items.forEach((item) => observer.unobserve(item));
      observer.disconnect();
    };
  }, [reels, activeIndex, dispatch]);

  if (reels.length === 0 && !isLoading) {
    return <ViberEmptyState onRefresh={onRefresh} />;
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {/* Scrollable vertical feed viewport */}
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="flex h-full w-full flex-col items-center overflow-y-auto overflow-x-hidden snap-y snap-mandatory scroll-smooth no-scrollbar py-2 sm:py-4 gap-4"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {reels.map((reel, index) => {
          // Lifecycle: active is playing; adjacent 1 item metadata preloaded; others dormant
          const isActive = index === activeIndex;

          return (
            <div
              key={reel.id}
              className="flex h-full w-full items-center justify-center snap-center shrink-0 min-h-[500px]"
            >
              <ViberReelItem
                reel={reel}
                isActive={isActive}
              />
            </div>
          );
        })}

        {isLoading && (
          <div className="flex h-32 w-full items-center justify-center">
            <Spinner className="size-8 text-primary animate-spin" />
          </div>
        )}
      </div>

      {/* Desktop Next/Previous Floating Navigation buttons */}
      <div className="hidden md:flex absolute right-6 top-1/2 -translate-y-1/2 flex-col gap-3 z-30 pointer-events-auto">
        <button
          type="button"
          onClick={goToPrev}
          disabled={!hasPrev}
          title="Previous Reel (Up Arrow)"
          aria-label="Previous Reel"
          className="flex size-11 items-center justify-center rounded-full bg-card/80 text-foreground border border-border shadow-lg backdrop-blur-md transition-all hover:bg-card hover:scale-105 active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronUp className="size-6" />
        </button>

        <div className="text-center text-[11px] font-semibold text-muted-foreground select-none">
          {totalReels > 0 ? `${activeIndex + 1}/${totalReels}` : ""}
        </div>

        <button
          type="button"
          onClick={goToNext}
          disabled={!hasNext}
          title="Next Reel (Down Arrow)"
          aria-label="Next Reel"
          className="flex size-11 items-center justify-center rounded-full bg-card/80 text-foreground border border-border shadow-lg backdrop-blur-md transition-all hover:bg-card hover:scale-105 active:scale-95 disabled:opacity-30 disabled:pointer-events-none"
        >
          <ChevronDown className="size-6" />
        </button>
      </div>
    </div>
  );
};
