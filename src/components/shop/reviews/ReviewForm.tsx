import React, { useState } from "react";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { productReviewSchema } from "@/validations/shop";

interface ReviewFormProps {
  isAuthenticated: boolean;
  isSubmitting: boolean;
  onSubmit: (payload: {
    rating: number;
    title: string;
    description: string;
  }) => Promise<boolean>;
}

export const ReviewForm: React.FC<ReviewFormProps> = ({
  isAuthenticated,
  isSubmitting,
  onSubmit,
}) => {
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  if (!isAuthenticated) {
    return (
      <div className="rounded-2xl border border-border bg-muted/30 p-4 text-center text-xs text-muted-foreground">
        Sign in with your account to write a product review.
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const parsed = productReviewSchema.safeParse({
      rating,
      title,
      description,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message || "Invalid review input");
      return;
    }

    const ok = await onSubmit(parsed.data);
    if (ok) {
      setTitle("");
      setDescription("");
      setRating(5);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-2xl border border-border bg-card p-5"
    >
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-bold text-foreground">Write a Review</h4>
        <span className="rounded-full bg-amber-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-amber-600 dark:text-amber-400">
          Demo Review Mode
        </span>
      </div>

      {/* Star Picker */}
      <div className="flex items-center gap-1.5">
        <span className="text-xs font-medium text-muted-foreground mr-2">
          Your Rating:
        </span>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className="p-0.5 transition-transform hover:scale-110"
            aria-label={`Rate ${star} stars`}
          >
            <Star
              className={`size-5 ${
                star <= rating
                  ? "fill-amber-400 text-amber-400"
                  : "text-muted-foreground/40"
              }`}
            />
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Review headline..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full rounded-xl border border-input-border bg-input px-3.5 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
      />

      <textarea
        rows={3}
        placeholder="Share your experience with this product..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full rounded-xl border border-input-border bg-input p-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-none"
      />

      {formError && (
        <p className="text-xs font-medium text-destructive">{formError}</p>
      )}

      <div className="flex justify-end">
        <Button
          type="submit"
          size="sm"
          disabled={isSubmitting}
          className="rounded-xl font-semibold gap-1.5"
        >
          {isSubmitting && <Spinner className="size-3.5 animate-spin" />}
          Submit Review
        </Button>
      </div>
    </form>
  );
};
