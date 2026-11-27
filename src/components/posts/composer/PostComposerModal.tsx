import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { ImagePlus, X, MapPin, BookOpen } from "lucide-react";
import { useCreatePost } from "@/hooks/posts";

const IMAGE_PRESETS = [
  "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=1200&auto=format&fit=crop",
];

export const PostComposerModal: React.FC = () => {
  const { isComposerOpen, isSubmitting, closeComposerModal, publishPost } =
    useCreatePost();

  const [caption, setCaption] = useState("");
  const [mediaUrls, setMediaUrls] = useState<string[]>([IMAGE_PRESETS[0]]);
  const [newUrlInput, setNewUrlInput] = useState("");
  const [location, setLocation] = useState("");
  const [isBlog, setIsBlog] = useState(false);
  const [blogTitle, setBlogTitle] = useState("");
  const [blogSummary, setBlogSummary] = useState("");

  const handleAddMediaUrl = () => {
    if (newUrlInput.trim()) {
      setMediaUrls((prev) => [...prev, newUrlInput.trim()]);
      setNewUrlInput("");
    }
  };

  const handleRemoveMedia = (index: number) => {
    setMediaUrls((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await publishPost({
      caption,
      mediaUrls,
      location: location.trim() || undefined,
      isBlog,
      blogTitle: isBlog ? blogTitle.trim() : undefined,
      blogSummary: isBlog ? blogSummary.trim() : undefined,
    });

    if (success) {
      setCaption("");
      setMediaUrls([IMAGE_PRESETS[0]]);
      setLocation("");
      setIsBlog(false);
      setBlogTitle("");
      setBlogSummary("");
    }
  };

  return (
    <Dialog open={isComposerOpen} onOpenChange={(open) => !open && closeComposerModal()}>
      <DialogContent className="sm:max-w-lg bg-card border-border p-6 rounded-2xl shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-bold text-foreground">
            Create New {isBlog ? "Article" : "Post"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          {/* Blog article mode toggle */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-muted/50 border border-border/60">
            <div className="flex items-center gap-2 text-xs font-semibold text-foreground">
              <BookOpen className="size-4 text-primary" />
              <span>Format as Long-Form Blog Article</span>
            </div>
            <button
              type="button"
              onClick={() => setIsBlog(!isBlog)}
              className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                isBlog ? "bg-primary" : "bg-muted-foreground/30"
              }`}
            >
              <span
                className={`pointer-events-none inline-block size-4 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                  isBlog ? "translate-x-4" : "translate-x-0"
                }`}
              />
            </button>
          </div>

          {/* If Blog mode, show title & summary */}
          {isBlog && (
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Article Title..."
                value={blogTitle}
                onChange={(e) => setBlogTitle(e.target.value)}
                required={isBlog}
                className="w-full rounded-xl bg-muted/60 border border-input-border/60 px-3.5 py-2 text-sm font-bold text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <input
                type="text"
                placeholder="Short summary (1-2 sentences)..."
                value={blogSummary}
                onChange={(e) => setBlogSummary(e.target.value)}
                className="w-full rounded-xl bg-muted/60 border border-input-border/60 px-3.5 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
            </div>
          )}

          {/* Caption textarea */}
          <div>
            <textarea
              rows={isBlog ? 5 : 3}
              placeholder={
                isBlog
                  ? "Write your full article body here..."
                  : "Write a caption... (e.g. Exploring Kyoto #travel #japan)"
              }
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              required
              className="w-full rounded-xl bg-muted/60 border border-input-border/60 p-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 resize-none"
            />
          </div>

          {/* Location field */}
          <div className="flex items-center gap-2 rounded-xl bg-muted/40 border border-input-border/40 px-3 py-1.5">
            <MapPin className="size-4 text-muted-foreground shrink-0" />
            <input
              type="text"
              placeholder="Add location (optional)..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-transparent text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
          </div>

          {/* Media Attachments Preview */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-muted-foreground flex items-center justify-between">
              <span>{isBlog ? "Cover Image" : "Images"} ({mediaUrls.length})</span>
              <span className="text-[11px] text-primary">Click preset or add URL</span>
            </label>

            <div className="flex flex-wrap gap-2">
              {mediaUrls.map((url, idx) => (
                <div
                  key={idx}
                  className="relative size-16 rounded-xl overflow-hidden border border-border group shrink-0"
                >
                  <img
                    src={url}
                    alt="Preview"
                    className="size-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveMedia(idx)}
                    className="absolute top-1 right-1 size-5 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-rose-500 transition-colors"
                  >
                    <X className="size-3" />
                  </button>
                </div>
              ))}

              {/* Add image input button */}
              <div className="flex items-center gap-1.5 w-full mt-1">
                <input
                  type="url"
                  placeholder="Paste image URL..."
                  value={newUrlInput}
                  onChange={(e) => setNewUrlInput(e.target.value)}
                  className="flex-1 rounded-xl bg-muted/40 border border-input-border/50 px-3 py-1.5 text-xs text-foreground placeholder:text-muted-foreground focus:outline-none"
                />
                <Button
                  type="button"
                  size="xs"
                  variant="outline"
                  onClick={handleAddMediaUrl}
                  disabled={!newUrlInput.trim()}
                  className="rounded-xl gap-1"
                >
                  <ImagePlus className="size-3" />
                  Add
                </Button>
              </div>

              {/* Quick Presets */}
              <div className="flex items-center gap-1.5 pt-1">
                <span className="text-[11px] text-muted-foreground">Presets:</span>
                {IMAGE_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setMediaUrls([preset])}
                    className="size-6 rounded-md overflow-hidden border border-border hover:ring-2 hover:ring-primary"
                  >
                    <img src={preset} alt="preset" className="size-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-end gap-2 pt-2 border-t border-border">
            <Button
              type="button"
              variant="ghost"
              onClick={closeComposerModal}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isSubmitting || !caption.trim() || mediaUrls.length === 0}
              className="gap-2 rounded-xl font-semibold"
            >
              {isSubmitting ? (
                <>
                  <Spinner className="size-4 animate-spin" />
                  Publishing...
                </>
              ) : (
                "Publish Post"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};
