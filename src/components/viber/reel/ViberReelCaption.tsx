import React, { useState } from "react";
import { Music2 } from "lucide-react";
import { ViberCreatorInfo } from "../creator/ViberCreatorInfo";
import type { ViberCreator, ViberAudioTrack } from "@/types/viber";

interface ViberReelCaptionProps {
  creator: ViberCreator;
  caption: string;
  tags?: string[];
  audio?: ViberAudioTrack;
  onFollowToggle?: () => void;
}

export const ViberReelCaption: React.FC<ViberReelCaptionProps> = ({
  creator,
  caption,
  tags: _tags = [],
  audio,
  onFollowToggle,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // Render text with clickable or styled tags
  const renderFormattedCaption = () => {
    const words = caption.split(" ");
    return words.map((word, index) => {
      if (word.startsWith("#")) {
        return (
          <span
            key={index}
            className="font-semibold text-white/95 hover:underline cursor-pointer"
          >
            {word}{" "}
          </span>
        );
      }
      return <span key={index}>{word} </span>;
    });
  };

  const isLongCaption = caption.length > 80;

  return (
    <div className="absolute bottom-4 left-4 right-16 z-20 flex flex-col gap-2.5 text-left pointer-events-auto">
      {/* Creator row */}
      <ViberCreatorInfo creator={creator} onFollowToggle={onFollowToggle} />

      {/* Caption description */}
      <div className="relative text-sm text-white/90 drop-shadow-[0_1px_3px_rgba(0,0,0,0.8)] leading-snug">
        <div
          className={
            !isExpanded && isLongCaption ? "line-clamp-2 pr-12" : "line-clamp-none"
          }
        >
          {renderFormattedCaption()}
        </div>

        {isLongCaption && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsExpanded(!isExpanded);
            }}
            className="text-xs font-bold text-white/75 hover:text-white mt-1 cursor-pointer"
          >
            {isExpanded ? "less" : "...more"}
          </button>
        )}
      </div>

      {/* Audio info */}
      {audio && (
        <div className="flex items-center gap-2 text-xs text-white/80 select-none">
          <Music2 className="size-3.5 shrink-0 animate-pulse text-primary" />
          <div className="overflow-hidden whitespace-nowrap max-w-[220px]">
            <span className="inline-block truncate">
              {audio.title} • {audio.artist}
            </span>
          </div>
        </div>
      )}
    </div>
  );
};
