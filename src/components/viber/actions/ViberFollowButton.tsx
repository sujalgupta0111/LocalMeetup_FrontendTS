import React from "react";
import { Button } from "@/components/ui/button";
import { Check, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface ViberFollowButtonProps {
  isFollowing?: boolean;
  onToggle: () => void;
  size?: "sm" | "default" | "xs";
  className?: string;
}

export const ViberFollowButton: React.FC<ViberFollowButtonProps> = ({
  isFollowing = false,
  onToggle,
  size = "xs",
  className,
}) => {
  return (
    <Button
      type="button"
      size={size}
      variant={isFollowing ? "secondary" : "default"}
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      className={cn(
        "rounded-full font-semibold transition-all shadow-sm",
        isFollowing
          ? "bg-white/20 text-white hover:bg-white/30 backdrop-blur-md border border-white/20"
          : "bg-primary text-primary-foreground hover:bg-primary/90",
        className
      )}
    >
      {isFollowing ? (
        <>
          <Check className="size-3 mr-1" />
          Following
        </>
      ) : (
        <>
          <Plus className="size-3 mr-1" />
          Follow
        </>
      )}
    </Button>
  );
};

