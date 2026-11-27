import React from "react";
import { Bookmark } from "lucide-react";
import { ViberIconButton } from "../shared/ViberIconButton";
import { cn } from "@/lib/utils";

interface ViberSaveButtonProps {
  isSaved?: boolean;
  savesCount: number;
  onToggle: () => void;
}

export const ViberSaveButton: React.FC<ViberSaveButtonProps> = ({
  isSaved = false,
  savesCount,
  onToggle,
}) => {
  return (
    <ViberIconButton
      icon={
        <Bookmark
          className={cn(
            "size-6 transition-all duration-200",
            isSaved
              ? "fill-amber-400 text-amber-400 scale-110"
              : "text-white group-hover:scale-110"
          )}
        />
      }
      label={savesCount}
      tooltip={isSaved ? "Saved" : "Save"}
      isActive={isSaved}
      activeColor="text-amber-400"
      onClick={onToggle}
      aria-label={isSaved ? "Remove from saved" : "Save reel"}
    />
  );
};

