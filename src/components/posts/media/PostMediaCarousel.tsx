import React, { useState, useEffect } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
  type CarouselApi,
} from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import type { PostMedia } from "@/types/posts";

interface PostMediaCarouselProps {
  media: PostMedia[];
  onMediaClick?: (url: string, altText?: string) => void;
  className?: string;
}

export const PostMediaCarousel: React.FC<PostMediaCarouselProps> = ({
  media,
  onMediaClick,
  className,
}) => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCurrentIndex(api.selectedScrollSnap());
    const onSelect = () => {
      setCurrentIndex(api.selectedScrollSnap());
    };

    api.on("select", onSelect);
    return () => {
      api.off("select", onSelect);
    };
  }, [api]);

  if (!media || media.length === 0) return null;

  // Single media item - no carousel chrome needed
  if (media.length === 1) {
    const item = media[0];
    return (
      <div
        className={cn(
          "relative w-full aspect-[4/5] sm:aspect-square bg-slate-950 overflow-hidden cursor-pointer",
          className
        )}
        onClick={() => onMediaClick?.(item.url, item.altText)}
      >
        <img
          src={item.url}
          alt={item.altText || "Post media"}
          loading="lazy"
          className="size-full object-cover transition-transform duration-300 hover:scale-[1.01]"
        />
      </div>
    );
  }

  // Multi-media Carousel
  return (
    <div className={cn("relative w-full overflow-hidden bg-slate-950", className)}>
      <Carousel
        setApi={setApi}
        opts={{ loop: false }}
        className="w-full select-none"
      >
        <CarouselContent className="-ml-0">
          {media.map((item, index) => (
            <CarouselItem
              key={item.id || index}
              className="pl-0 cursor-pointer"
              onClick={() => onMediaClick?.(item.url, item.altText)}
            >
              <div className="relative w-full aspect-[4/5] sm:aspect-square overflow-hidden bg-slate-950 flex items-center justify-center">
                <img
                  src={item.url}
                  alt={item.altText || `Media ${index + 1}`}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-300 hover:scale-[1.01]"
                />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>

        {/* Carousel Prev/Next Buttons (hidden on mobile, visible on desktop hover) */}
        <div className="hidden sm:block">
          <CarouselPrevious className="absolute left-3 top-1/2 -translate-y-1/2 size-8 bg-black/60 hover:bg-black/80 text-white border-none shadow-md backdrop-blur-sm" />
          <CarouselNext className="absolute right-3 top-1/2 -translate-y-1/2 size-8 bg-black/60 hover:bg-black/80 text-white border-none shadow-md backdrop-blur-sm" />
        </div>
      </Carousel>

      {/* Slide dots indicator */}
      <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-1.5 pointer-events-none z-10">
        {media.map((_, index) => (
          <span
            key={index}
            className={cn(
              "size-1.5 rounded-full transition-all duration-200 shadow-sm",
              currentIndex === index
                ? "bg-primary w-3.5"
                : "bg-white/60 hover:bg-white"
            )}
          />
        ))}
      </div>

      {/* Counter badge top right */}
      <div className="absolute top-3 right-3 z-10 rounded-full bg-black/60 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-md border border-white/10 select-none">
        {currentIndex + 1}/{media.length}
      </div>
    </div>
  );
};

