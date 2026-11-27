import React from "react";
import { CheckCircle2 } from "lucide-react";
import { ViberFollowButton } from "../actions/ViberFollowButton";
import type { ViberCreator } from "@/types/viber";

interface ViberCreatorInfoProps {
  creator: ViberCreator;
  onFollowToggle?: () => void;
  showFollowButton?: boolean;
}

export const ViberCreatorInfo: React.FC<ViberCreatorInfoProps> = ({
  creator,
  onFollowToggle,
  showFollowButton = true,
}) => {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className="font-bold text-white text-sm truncate drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
          @{creator.username}
        </span>
        {creator.isVerified && (
          <CheckCircle2 className="size-4 fill-sky-500 text-black shrink-0" />
        )}
      </div>

      {showFollowButton && onFollowToggle && (
        <ViberFollowButton
          isFollowing={creator.isFollowing}
          onToggle={onFollowToggle}
          size="xs"
        />
      )}
    </div>
  );
};

