import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
  images: string[];
  productName: string;
}

export const ProductGallery: React.FC<ProductGalleryProps> = ({
  images,
  productName,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    setSelectedIndex(0);
  }, [images]);

  const activeImage = images[selectedIndex] || images[0];

  return (
    <div className="space-y-3">
      {/* Main Image */}
      <div className="aspect-square w-full overflow-hidden rounded-2xl border border-border bg-muted shadow-sm">
        <img
          src={activeImage}
          alt={productName}
          className="size-full object-cover"
        />
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-2.5 overflow-x-auto pb-1">
          {images.map((img, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                "size-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                selectedIndex === idx
                  ? "border-primary ring-2 ring-primary/30"
                  : "border-border opacity-70 hover:opacity-100"
              )}
            >
              <img
                src={img}
                alt={`${productName} thumbnail ${idx + 1}`}
                className="size-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
