import React from "react";
import { MessageCircle } from "lucide-react";
import { ViberIconButton } from "../shared/ViberIconButton";

interface ViberCommentButtonProps {
  commentsCount: number;
  onClick: () => void;
}

export const ViberCommentButton: React.FC<ViberCommentButtonProps> = ({
  commentsCount,
  onClick,
}) => {
  return (
    <ViberIconButton
      icon={
        <MessageCircle className="size-6 text-white transition-transform duration-200 group-hover:scale-110" />
      }
      label={commentsCount}
      tooltip="Comments"
      onClick={onClick}
      aria-label="View comments"
    />
  );
};

