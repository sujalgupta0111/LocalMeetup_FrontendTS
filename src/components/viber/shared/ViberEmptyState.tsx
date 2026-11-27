import React from "react";
import { Film, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ViberEmptyStateProps {
  title?: string;
  description?: string;
  onRefresh?: () => void;
}

export const ViberEmptyState: React.FC<ViberEmptyStateProps> = ({
  title = "No Reels Found",
  description = "Check back soon for new vibes or switch to another feed.",
  onRefresh,
}) => {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center text-muted-foreground">
      <div className="mb-4 flex size-20 items-center justify-center rounded-3xl bg-muted/30 border border-border/50 text-primary">
        <Film className="size-10 stroke-[1.5]" />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2">{title}</h3>
      <p className="max-w-sm text-sm text-muted-foreground mb-6 leading-relaxed">
        {description}
      </p>
      {onRefresh && (
        <Button
          onClick={onRefresh}
          variant="outline"
          className="gap-2 rounded-full border-border/60 hover:bg-muted"
        >
          <RefreshCw className="size-4" />
          Refresh Feed
        </Button>
      )}
    </div>
  );
};

