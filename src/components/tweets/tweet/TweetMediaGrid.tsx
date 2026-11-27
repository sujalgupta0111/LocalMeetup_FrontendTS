import React from "react";
import { cn } from "@/lib/utils";
import type { TweetMedia } from "@/types/tweets";

interface TweetMediaGridProps {
  media?: TweetMedia[];
  onMediaClick?: (url: string) => void;
  className?: string;
}

export const TweetMediaGrid: React.FC<TweetMediaGridProps> = ({
  media,
  onMediaClick,
  className,
}) => {
  if (!media || media.length === 0) return null;

  const count = media.length;

  if (count === 1) {
    const item = media[0];
    return (
      <div
        className={cn(
          "relative mt-2.5 overflow-hidden rounded-2xl border border-border/60 max-h-[420px] bg-muted/40 cursor-pointer",
          className
        )}
        onClick={(e) => {
          e.stopPropagation();
          onMediaClick?.(item.url);
        }}
      >
        <img
          src={item.url}
          alt={item.altText || "Tweet attachment"}
          loading="lazy"
          className="size-full max-h-[420px] object-cover hover:opacity-95 transition-opacity"
        />
      </div>
    );
  }

  // 2, 3, or 4 images grid
  return (
    <div
      className={cn(
        "grid gap-1 mt-2.5 overflow-hidden rounded-2xl border border-border/60 max-h-[420px]",
        count === 2 && "grid-cols-2",
        count === 3 && "grid-cols-2",
        count >= 4 && "grid-cols-2",
        className
      )}
    >
      {media.slice(0, 4).map((item, index) => (
        <div
          key={item.id || index}
          className={cn(
            "relative overflow-hidden bg-muted/40 cursor-pointer aspect-video",
            count === 3 && index === 0 && "row-span-2 aspect-auto"
          )}
          onClick={(e) => {
            e.stopPropagation();
            onMediaClick?.(item.url);
          }}
        >
          <img
            src={item.url}
            alt={item.altText || `Attachment ${index + 1}`}
            loading="lazy"
            className="size-full object-cover hover:opacity-95 transition-opacity"
          />
        </div>
      ))}
    </div>
  );
};

