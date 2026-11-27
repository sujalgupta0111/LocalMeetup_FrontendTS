import React from "react";
import { Spinner } from "@/components/ui/spinner";

interface ViberReelLoaderProps {
  show: boolean;
}

export const ViberReelLoader: React.FC<ViberReelLoaderProps> = ({ show }) => {
  if (!show) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-black/20 backdrop-blur-[2px]">
      <div className="flex size-14 items-center justify-center rounded-2xl bg-black/60 text-white backdrop-blur-md shadow-xl">
        <Spinner className="size-7 text-primary animate-spin" />
      </div>
    </div>
  );
};

