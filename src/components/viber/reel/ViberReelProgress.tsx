import React, { useRef } from "react";

interface ViberReelProgressProps {
  progress: number; // 0 to 100
  onSeek?: (percentage: number) => void;
}

export const ViberReelProgress: React.FC<ViberReelProgressProps> = ({
  progress,
  onSeek,
}) => {
  const barRef = useRef<HTMLDivElement | null>(null);

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!onSeek || !barRef.current) return;
    const rect = barRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const newProgress = Math.max(0, Math.min(100, (clickX / rect.width) * 100));
    onSeek(newProgress);
  };

  return (
    <div
      ref={barRef}
      onClick={handleClick}
      className="group absolute bottom-0 left-0 right-0 z-30 h-1.5 cursor-pointer bg-white/20 transition-all hover:h-2.5"
    >
      <div
        className="h-full bg-primary transition-[width] duration-100 ease-linear rounded-r-full shadow-[0_0_8px_rgba(139,92,246,0.6)]"
        style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
      />
    </div>
  );
};

