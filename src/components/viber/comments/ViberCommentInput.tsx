import React, { useState } from "react";
import { Send, Smile } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface ViberCommentInputProps {
  onSubmit: (content: string) => Promise<void>;
  isSubmitting?: boolean;
  replyToUsername?: string | null;
  onCancelReply?: () => void;
}

const QUICK_EMOJIS = ["❤️", "🔥", "👏", "😂", "🙌", "😍", "✨", "🚀"];

export const ViberCommentInput: React.FC<ViberCommentInputProps> = ({
  onSubmit,
  isSubmitting = false,
  replyToUsername,
  onCancelReply,
}) => {
  const [content, setContent] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim() || isSubmitting) return;

    await onSubmit(content.trim());
    setContent("");
  };

  const handleEmojiClick = (emoji: string) => {
    setContent((prev) => prev + emoji);
  };

  return (
    <div className="border-t border-border bg-card p-3 flex flex-col gap-2">
      {/* Reply header if replying */}
      {replyToUsername && (
        <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
          <span>
            Replying to <span className="font-semibold text-primary">@{replyToUsername}</span>
          </span>
          {onCancelReply && (
            <button
              type="button"
              onClick={onCancelReply}
              className="text-xs hover:text-foreground font-semibold"
            >
              Cancel
            </button>
          )}
        </div>
      )}

      {/* Emoji quick-pick bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5">
        <Smile className="size-4 text-muted-foreground shrink-0 mr-1" />
        {QUICK_EMOJIS.map((emoji) => (
          <button
            key={emoji}
            type="button"
            onClick={() => handleEmojiClick(emoji)}
            className="flex size-7 items-center justify-center rounded-full hover:bg-muted text-sm transition-transform active:scale-125"
          >
            {emoji}
          </button>
        ))}
      </div>

      {/* Input form */}
      <form onSubmit={handleSubmit} className="flex items-center gap-2">
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder={
            replyToUsername
              ? `Reply to @${replyToUsername}...`
              : "Add a comment..."
          }
          disabled={isSubmitting}
          className="flex-1 rounded-full bg-muted/60 border border-input-border/50 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
        />

        <Button
          type="submit"
          size="sm"
          disabled={!content.trim() || isSubmitting}
          className="rounded-full size-9 p-0 shrink-0"
        >
          {isSubmitting ? (
            <Spinner className="size-4 animate-spin" />
          ) : (
            <Send className="size-4" />
          )}
        </Button>
      </form>
    </div>
  );
};

