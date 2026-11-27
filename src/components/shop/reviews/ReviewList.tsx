import React from "react";
import { Star, Info } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import { ReviewSummary } from "./ReviewSummary";
import { ReviewForm } from "./ReviewForm";
import type { ProductReviewsResponse } from "@/types/shop";

interface ReviewListProps {
  reviewsData: ProductReviewsResponse | null;
  sortBy: "newest" | "highest" | "lowest";
  onSortChange: (sort: "newest" | "highest" | "lowest") => void;
  isLoading: boolean;
  isAuthenticated: boolean;
  isSubmitting: boolean;
  onSubmitReview: (payload: {
    rating: number;
    title: string;
    description: string;
  }) => Promise<boolean>;
}

export const ReviewList: React.FC<ReviewListProps> = ({
  reviewsData,
  sortBy,
  onSortChange,
  isLoading,
  isAuthenticated,
  isSubmitting,
  onSubmitReview,
}) => {
  return (
    <section className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-foreground">
            Customer Reviews & Ratings
          </h2>
          <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
            <Info className="size-3.5" />
            Sample demo reviews are clearly labeled while backend review APIs
            are pending.
          </p>
        </div>

        <select
          aria-label="Sort reviews"
          value={sortBy}
          onChange={(e) =>
            onSortChange(e.target.value as "newest" | "highest" | "lowest")
          }
          className="h-9 rounded-xl border border-input-border bg-card px-3 text-xs font-semibold text-foreground focus:border-primary focus:outline-none"
        >
          <option value="newest">Sort: Newest First</option>
          <option value="highest">Sort: Highest Rated</option>
          <option value="lowest">Sort: Lowest Rated</option>
        </select>
      </div>

      {reviewsData && (
        <ReviewSummary
          averageRating={reviewsData.averageRating}
          totalCount={reviewsData.totalCount}
          distribution={reviewsData.distribution}
        />
      )}

      <ReviewForm
        isAuthenticated={isAuthenticated}
        isSubmitting={isSubmitting}
        onSubmit={onSubmitReview}
      />

      {isLoading ? (
        <div className="flex justify-center py-8">
          <Spinner className="size-6 animate-spin text-primary" />
        </div>
      ) : !reviewsData || reviewsData.reviews.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
          No reviews yet for this product.
        </div>
      ) : (
        <div className="space-y-3">
          {reviewsData.reviews.map((rev) => (
            <div
              key={rev.id}
              className="rounded-2xl border border-border bg-card p-4 space-y-2"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-foreground">
                    {rev.userName}
                  </span>
                  {rev.isDemoData && (
                    <Badge
                      variant="secondary"
                      className="text-[10px] font-semibold"
                    >
                      Sample Review
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-muted-foreground">
                  {new Date(rev.createdAt).toLocaleDateString()}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`size-3.5 ${
                      star <= rev.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground/30"
                    }`}
                  />
                ))}
                <span className="ml-1.5 text-sm font-bold text-foreground">
                  {rev.title}
                </span>
              </div>

              <p className="text-sm text-foreground/90 leading-relaxed">
                {rev.description}
              </p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
