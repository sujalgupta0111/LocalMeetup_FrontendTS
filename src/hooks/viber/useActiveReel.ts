import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import type { ViberReel } from "@/types/viber";

export const useActiveReel = () => {
  const { reels, activeIndex, activeReelId, isPlaying, isMuted } = useSelector(
    (state: RootState) => state.viber
  );

  const currentReel: ViberReel | undefined = reels[activeIndex];
  const totalReels = reels.length;
  const hasPrev = activeIndex > 0;
  const hasNext = activeIndex < totalReels - 1;

  return {
    currentReel,
    activeIndex,
    activeReelId,
    totalReels,
    hasPrev,
    hasNext,
    isPlaying,
    isMuted,
  };
};

