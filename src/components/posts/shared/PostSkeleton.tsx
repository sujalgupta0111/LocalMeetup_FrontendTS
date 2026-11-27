import React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export const PostSkeleton: React.FC = () => {
  return (
    <div className="w-full max-w-xl mx-auto rounded-2xl bg-card border border-border shadow-sm p-4 mb-6 space-y-3">
      {/* Header skeleton */}
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 rounded-full" />
        <div className="space-y-1.5 flex-1">
          <Skeleton className="h-3.5 w-28" />
          <Skeleton className="h-2.5 w-16" />
        </div>
      </div>

      {/* Media box */}
      <Skeleton className="w-full aspect-square rounded-xl" />

      {/* Actions */}
      <div className="flex justify-between pt-1">
        <div className="flex gap-2">
          <Skeleton className="size-6 rounded-full" />
          <Skeleton className="size-6 rounded-full" />
          <Skeleton className="size-6 rounded-full" />
        </div>
        <Skeleton className="size-6 rounded" />
      </div>

      {/* Caption lines */}
      <div className="space-y-1.5 pt-1">
        <Skeleton className="h-3 w-20" />
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-3 w-3/4" />
      </div>
    </div>
  );
};

