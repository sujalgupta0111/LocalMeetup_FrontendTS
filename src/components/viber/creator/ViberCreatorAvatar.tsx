import React from "react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Plus, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ViberCreator } from "@/types/viber";

interface ViberCreatorAvatarProps {
  creator: ViberCreator;
  showFollowBadge?: boolean;
  onFollowToggle?: () => void;
  size?: "sm" | "default" | "lg";
  className?: string;
}

export const ViberCreatorAvatar: React.FC<ViberCreatorAvatarProps> = ({
  creator,
  showFollowBadge = false,
  onFollowToggle,
  size = "default",
  className,
}) => {
  const getInitials = (name: string): string => {
    return name
      .split(" ")
      .map((p) => p[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className={cn("relative inline-block select-none", className)}>
      <div className="rounded-full p-0.5 bg-gradient-to-tr from-amber-500 via-rose-500 to-primary">
        <Avatar
          size={size}
          className="ring-2 ring-black border border-white/20"
        >
          <AvatarImage
            src={creator.avatarUrl}
            alt={creator.displayName}
            className="object-cover"
          />
          <AvatarFallback className="bg-slate-800 text-white font-semibold">
            {getInitials(creator.displayName || creator.username)}
          </AvatarFallback>
        </Avatar>
      </div>

      {showFollowBadge && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onFollowToggle?.();
          }}
          className={cn(
            "absolute -bottom-1.5 left-1/2 -translate-x-1/2 flex size-5 items-center justify-center rounded-full text-white shadow-md transition-transform hover:scale-110 active:scale-95",
            creator.isFollowing
              ? "bg-slate-700 hover:bg-slate-600"
              : "bg-rose-500 hover:bg-rose-600"
          )}
          title={creator.isFollowing ? "Following" : "Follow"}
          aria-label={creator.isFollowing ? "Unfollow" : "Follow"}
        >
          {creator.isFollowing ? (
            <Check className="size-3 stroke-[2.5]" />
          ) : (
            <Plus className="size-3 stroke-[3]" />
          )}
        </button>
      )}
    </div>
  );
};

