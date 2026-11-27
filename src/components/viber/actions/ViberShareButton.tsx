import React from "react";
import { Share2 } from "lucide-react";
import { ViberIconButton } from "../shared/ViberIconButton";

interface ViberShareButtonProps {
  sharesCount: number;
  onClick: () => void;
}

export const ViberShareButton: React.FC<ViberShareButtonProps> = ({
  sharesCount,
  onClick,
}) => {
  return (
    <ViberIconButton
      icon={
        <Share2 className="size-6 text-white transition-transform duration-200 group-hover:scale-110" />
      }
      label={sharesCount}
      tooltip="Share"
      onClick={onClick}
      aria-label="Share reel"
    />
  );
};

