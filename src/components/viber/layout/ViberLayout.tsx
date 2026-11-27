import React from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { ViberHeader } from "./ViberHeader";
import { cn } from "@/lib/utils";
import type { ViberFeedFilter } from "@/types/viber";

interface ViberLayoutProps {
  currentFilter: ViberFeedFilter;
  onFilterChange: (filter: ViberFeedFilter) => void;
  children: React.ReactNode;
  className?: string;
}

export const ViberLayout: React.FC<ViberLayoutProps> = ({
  currentFilter,
  onFilterChange,
  children,
  className,
}) => {
  const { reels, activeIndex } = useSelector((state: RootState) => state.viber);
  const activeReel = reels[activeIndex];

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-background select-none",
        className
      )}
    >
      {/* Ambient background blur (Desktop immersion effect) */}
      {activeReel && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-25 dark:opacity-15 blur-3xl scale-125 transition-all duration-700 overflow-hidden"
          style={{
            backgroundImage: `url(${activeReel.thumbnailUrl})`,
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
      )}

      {/* Top Floating Feed Header */}
      <div className="absolute top-2 inset-x-0 z-30 flex justify-center">
        <ViberHeader
          currentFilter={currentFilter}
          onFilterChange={onFilterChange}
        />
      </div>

      {/* Main Reel Viewport */}
      <main className="relative flex h-full w-full flex-1 min-h-0 items-center justify-center pt-14 pb-2">
        {children}
      </main>
    </div>
  );
};

