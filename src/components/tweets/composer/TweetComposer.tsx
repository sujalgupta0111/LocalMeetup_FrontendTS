import React, { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/store/store";
import { useTweetComposer } from "@/hooks/tweets";
import { SocialUserAvatar } from "@/components/shared/social";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ImagePlus, X, Smile, Sparkles } from "lucide-react";

const IMAGE_PRESETS = [
  "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?q=80&w=1200&auto=format&fit=crop",
];

export const TweetComposer: React.FC = () => {
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const {
    text,
    setText,
    mediaUrls,
    addMediaUrl,
    removeMediaUrl,
    remainingChars,
    isOverLimit,
    percentComplete,
    isSubmitting,
    submitTweet,
  } = useTweetComposer();

  const [showMediaInput, setShowMediaInput] = useState(false);
  const [imageUrl, setImageUrl] = useState("");

  const handleAddImage = () => {
    if (imageUrl.trim()) {
      addMediaUrl(imageUrl.trim());
      setImageUrl("");
      setShowMediaInput(false);
    }
  };

  return (
    <div className="flex gap-3 px-4 py-3.5 border-b border-border/60 bg-card select-none">
      {/* Left Column: Author Avatar */}
      <div className="shrink-0 pt-1">
        <SocialUserAvatar
          avatarUrl={currentUser?.avatarUrl}
          username={currentUser?.username}
          name={currentUser?.firstName || currentUser?.username}
          size="default"
        />
      </div>

      {/* Right Column: Input & Controls */}
      <div className="flex-1 min-w-0">
        <textarea
          rows={3}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="What is happening?!"
          className="w-full bg-transparent text-[16px] text-foreground placeholder:text-muted-foreground focus:outline-none resize-none leading-relaxed"
        />

        {/* Media Attachments Preview */}
        {mediaUrls.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {mediaUrls.map((url, idx) => (
              <div
                key={idx}
                className="relative size-20 rounded-xl overflow-hidden border border-border/80 group"
              >
                <img
                  src={url}
                  alt="Attachment"
                  className="size-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => removeMediaUrl(idx)}
                  className="absolute top-1 right-1 size-5 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-500 transition-colors"
                >
                  <X className="size-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Image URL input tray */}
        {showMediaInput && (
          <div className="flex items-center gap-2 p-2 rounded-xl bg-muted/50 border border-input-border/50 mb-3">
            <input
              type="url"
              placeholder="Paste image URL..."
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              className="flex-1 bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <Button
              type="button"
              size="xs"
              onClick={handleAddImage}
              disabled={!imageUrl.trim()}
              className="rounded-lg"
            >
              Add
            </Button>
            {IMAGE_PRESETS.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => addMediaUrl(p)}
                className="size-6 rounded border border-border overflow-hidden hover:ring-2 hover:ring-primary"
                title="Quick sample"
              >
                <img src={p} alt="sample" className="size-full object-cover" />
              </button>
            ))}
          </div>
        )}

        {/* Bottom Toolbar & Post Button */}
        <div className="flex items-center justify-between pt-2 border-t border-border/40">
          {/* Action icon buttons */}
          <div className="flex items-center gap-1 text-primary">
            <button
              type="button"
              onClick={() => setShowMediaInput(!showMediaInput)}
              className="p-2 rounded-full hover:bg-primary/10 transition-colors"
              title="Add Image"
              aria-label="Add Image"
            >
              <ImagePlus className="size-4.5" />
            </button>
            <button
              type="button"
              onClick={() => setText((prev) => prev + " ✨")}
              className="p-2 rounded-full hover:bg-primary/10 transition-colors"
              title="Add Emoji"
              aria-label="Add Emoji"
            >
              <Smile className="size-4.5" />
            </button>
            <button
              type="button"
              onClick={() => setText((prev) => prev + " #tech")}
              className="p-2 rounded-full hover:bg-primary/10 transition-colors"
              title="Add Tag"
              aria-label="Add Tag"
            >
              <Sparkles className="size-4.5" />
            </button>
          </div>

          {/* Right side: Character counter ring + Post Button */}
          <div className="flex items-center gap-3">
            {text.length > 0 && (
              <div className="flex items-center gap-2">
                <span
                  className={`text-xs font-semibold ${
                    isOverLimit
                      ? "text-destructive"
                      : remainingChars <= 20
                      ? "text-amber-500"
                      : "text-muted-foreground"
                  }`}
                >
                  {remainingChars}
                </span>

                {/* Circular progress indicator */}
                <div className="relative size-6">
                  <svg className="size-full -rotate-90" viewBox="0 0 36 36">
                    <path
                      className="text-muted/30"
                      strokeWidth="3.5"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                    <path
                      className={
                        isOverLimit
                          ? "text-destructive"
                          : percentComplete > 90
                          ? "text-amber-500"
                          : "text-primary"
                      }
                      strokeDasharray={`${percentComplete}, 100`}
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                </div>
              </div>
            )}

            <Button
              type="button"
              size="sm"
              disabled={
                isSubmitting ||
                isOverLimit ||
                (!text.trim() && mediaUrls.length === 0)
              }
              onClick={submitTweet}
              className="rounded-full px-5 font-bold shadow-sm"
            >
              {isSubmitting ? (
                <Spinner className="size-4 animate-spin" />
              ) : (
                "Post"
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

