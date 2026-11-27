import React from "react";
import { Volume2, VolumeX } from "lucide-react";

interface ViberVolumeIndicatorProps {
  show: boolean;
  isMuted: boolean;
}

export const ViberVolumeIndicator: React.FC<ViberVolumeIndicatorProps> = ({
  show,
  isMuted,
}) => {
  if (!show) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center">
      <div className="flex size-16 items-center justify-center rounded-full bg-black/70 text-white backdrop-blur-md shadow-2xl animate-in zoom-in-75 fade-in duration-200">
        {isMuted ? <VolumeX className="size-8" /> : <Volume2 className="size-8 text-primary" />}
      </div>
    </div>
  );
};

