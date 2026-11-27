import React from "react";
import { Image as ImageIcon, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PostEmptyStateProps {
  title?: string;
  description?: string;
  onRefresh?: () => void;
}

export const PostEmptyState: React.FC<PostEmptyStateProps> = ({
  title = "No Posts Yet",
  description = "No posts match this filter. Follow creators or be the first to share a moment!",
  onRefresh,
}) => {
  return (
    <div className="flex w-full max-w-md mx-auto flex-col items-center justify-center p-8 text-center text-muted-foreground my-8">
      <div className="mb-4 flex size-18 items-center justify-center rounded-3xl bg-muted/40 border border-border/50 text-primary">
        <ImageIcon className="size-9 stroke-[1.5]" />
      </div>
      <h3 className="text-lg font-bold text-foreground mb-1.5">{title}</h3>
      <p className="text-xs text-muted-foreground mb-5 max-w-xs leading-relaxed">
        {description}
      </p>
      {onRefresh && (
        <Button
          onClick={onRefresh}
          variant="outline"
          size="sm"
          className="gap-2 rounded-full border-border/60 hover:bg-muted"
        >
          <RefreshCw className="size-3.5" />
          Refresh Feed
        </Button>
      )}
    </div>
  );
};

