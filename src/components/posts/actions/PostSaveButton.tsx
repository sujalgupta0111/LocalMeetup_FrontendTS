import React from "react";
import { Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

interface PostSaveButtonProps {
  isSaved?: boolean;
  onToggle: () => void;
}

export const PostSaveButton: React.FC<PostSaveButtonProps> = ({
  isSaved = false,
  onToggle,
}) => {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="group text-foreground hover:text-amber-500 transition-colors p-1"
      aria-label={isSaved ? "Remove from bookmarks" : "Save post"}
    >
      <Bookmark
        className={cn(
          "size-6 transition-all duration-200 group-hover:scale-110 active:scale-125",
          isSaved
            ? "fill-amber-500 text-amber-500 scale-105"
            : "text-foreground group-hover:text-amber-500"
        )}
      />
    </button>
  );
};

