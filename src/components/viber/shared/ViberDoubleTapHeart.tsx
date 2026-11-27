import React from "react";
import { Heart } from "lucide-react";

interface ViberDoubleTapHeartProps {
  show: boolean;
}

export const ViberDoubleTapHeart: React.FC<ViberDoubleTapHeartProps> = ({ show }) => {
  if (!show) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
      <div className="animate-in fade-in zoom-in-50 duration-300 ease-out fill-rose-500 text-rose-500 drop-shadow-[0_0_24px_rgba(244,63,94,0.8)]">
        <Heart className="size-28 fill-current stroke-white stroke-2 animate-bounce" />
      </div>
    </div>
  );
};

