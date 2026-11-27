import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

interface SocialUserAvatarProps {
  avatarUrl?: string;
  name?: string;
  username?: string;
  size?: "sm" | "default" | "lg";
  hasStory?: boolean;
  className?: string;
  onClick?: () => void;
}

export const SocialUserAvatar: React.FC<SocialUserAvatarProps> = ({
  avatarUrl,
  name = "User",
  username,
  size = "default",
  hasStory = false,
  className,
  onClick,
}) => {
  const getInitials = (text: string): string => {
    return text
      .split(" ")
      .map((part) => part[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const displayName = name || username || "U";

  const avatarElement = (
    <Avatar
      size={size}
      className={cn(
        "cursor-pointer select-none transition-transform duration-150 hover:scale-105",
        className
      )}
      onClick={onClick}
    >
      <AvatarImage src={avatarUrl} alt={displayName} className="object-cover" />
      <AvatarFallback className="bg-primary/10 text-primary font-bold text-xs">
        {getInitials(displayName)}
      </AvatarFallback>
    </Avatar>
  );

  if (hasStory) {
    return (
      <div className="rounded-full p-0.5 bg-gradient-to-tr from-amber-500 via-rose-500 to-primary inline-flex items-center justify-center">
        {avatarElement}
      </div>
    );
  }

  return avatarElement;
};

