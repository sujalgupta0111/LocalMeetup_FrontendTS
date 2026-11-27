import React from "react";
import { MessageSquare, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TweetEmptyStateProps {
  title?: string;
  description?: string;
  onRefresh?: () => void;
}

export const TweetEmptyState: React.FC<TweetEmptyStateProps> = ({
  title = "No Posts in Your Timeline",
  description = "When people you follow share updates, they will appear here.",
  onRefresh,
}) => {
  return (
    <div className="flex w-full max-w-md mx-auto flex-col items-center justify-center p-8 text-center text-muted-foreground my-8">
      <div className="mb-4 flex size-16 items-center justify-center rounded-3xl bg-muted/40 border border-border/50 text-primary">
        <MessageSquare className="size-8 stroke-[1.5]" />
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
          Refresh Timeline
        </Button>
      )}
    </div>
  );
};

