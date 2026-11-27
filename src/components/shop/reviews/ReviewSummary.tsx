import React from "react";
import { Star } from "lucide-react";
import type { RatingDistribution } from "@/types/shop";

interface ReviewSummaryProps {
  averageRating: number;
  totalCount: number;
  distribution: RatingDistribution;
}

export const ReviewSummary: React.FC<ReviewSummaryProps> = ({
  averageRating,
  totalCount,
  distribution,
}) => {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 rounded-2xl border border-border bg-card p-5">
      {/* Average */}
      <div className="flex flex-col items-center justify-center border-b sm:border-b-0 sm:border-r border-border/60 pb-4 sm:pb-0 sm:pr-4 text-center">
        <div className="flex items-center gap-1.5">
          <span className="text-4xl font-extrabold text-foreground">
            {averageRating.toFixed(1)}
          </span>
          <Star className="size-7 fill-amber-400 text-amber-400" />
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          Based on {totalCount} {totalCount === 1 ? "review" : "reviews"}
        </p>
      </div>

      {/* 5-to-1 Breakdown */}
      <div className="sm:col-span-2 space-y-2">
        {([5, 4, 3, 2, 1] as const).map((star) => {
          const count = distribution[star] || 0;
          const pct = totalCount > 0 ? Math.round((count / totalCount) * 100) : 0;

          return (
            <div key={star} className="flex items-center gap-3 text-xs">
              <span className="w-8 font-semibold text-foreground flex items-center gap-0.5">
                {star}
                <Star className="size-3 fill-amber-400 text-amber-400" />
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full rounded-full bg-amber-400 transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
              <span className="w-8 text-right text-muted-foreground">
                {count}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
