import React, { useState } from "react";
import type { PostAuthor } from "@/types/posts";

interface PostCaptionProps {
  author: PostAuthor;
  caption: string;
  tags?: string[];
  commentsCount: number;
  onCommentsClick?: () => void;
}

export const PostCaption: React.FC<PostCaptionProps> = ({
  author,
  caption,
  tags = [],
  commentsCount,
  onCommentsClick,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const isLong = caption.length > 90;

  const renderFormattedCaption = () => {
    const words = caption.split(" ");
    return words.map((word, index) => {
      if (word.startsWith("#")) {
        return (
          <span
            key={index}
            className="text-primary font-semibold hover:underline cursor-pointer"
          >
            {word}{" "}
          </span>
        );
      }
      return <span key={index}>{word} </span>;
    });
  };

  return (
    <div className="px-4 pb-3 space-y-1.5 text-sm">
      {/* Caption text */}
      <div className="leading-snug text-foreground/90 break-words">
        <span className="font-bold text-foreground mr-1.5 hover:underline cursor-pointer">
          {author.username}
        </span>
        <span className={!isExpanded && isLong ? "line-clamp-2 inline" : "inline"}>
          {renderFormattedCaption()}
        </span>

        {isLong && (
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-xs font-semibold text-muted-foreground hover:text-foreground ml-1 inline-block"
          >
            {isExpanded ? "less" : "...more"}
          </button>
        )}
      </div>

      {/* Tags line if provided and not in caption */}
      {tags.length > 0 && !caption.includes("#") && (
        <div className="flex flex-wrap gap-1 text-xs text-primary font-medium">
          {tags.map((tag) => (
            <span key={tag} className="hover:underline cursor-pointer">
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* View all comments action */}
      {commentsCount > 0 && onCommentsClick && (
        <button
          type="button"
          onClick={onCommentsClick}
          className="text-xs text-muted-foreground hover:text-foreground block pt-0.5"
        >
          View all {commentsCount} comments
        </button>
      )}
    </div>
  );
};

