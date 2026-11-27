import React from "react";

interface TweetContentProps {
  text: string;
}

export const TweetContent: React.FC<TweetContentProps> = ({ text }) => {
  const renderFormattedText = () => {
    // Regex matching hashtags (#word), mentions (@word), and urls (http:// or https://)
    const tokenRegex = /(#[a-zA-Z0-9_]+|@[a-zA-Z0-9_]+|https?:\/\/[^\s]+)/g;
    const parts = text.split(tokenRegex);

    return parts.map((part, index) => {
      if (part.startsWith("#")) {
        return (
          <span
            key={index}
            className="text-primary hover:underline cursor-pointer font-medium"
            onClick={(e) => e.stopPropagation()}
          >
            {part}
          </span>
        );
      }
      if (part.startsWith("@")) {
        return (
          <span
            key={index}
            className="text-primary hover:underline cursor-pointer font-medium"
            onClick={(e) => e.stopPropagation()}
          >
            {part}
          </span>
        );
      }
      if (part.startsWith("http://") || part.startsWith("https://")) {
        return (
          <a
            key={index}
            href={part}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline break-all"
            onClick={(e) => e.stopPropagation()}
          >
            {part}
          </a>
        );
      }
      return <span key={index}>{part}</span>;
    });
  };

  return (
    <p className="text-[15px] text-foreground leading-relaxed break-words whitespace-pre-wrap select-text">
      {renderFormattedText()}
    </p>
  );
};

