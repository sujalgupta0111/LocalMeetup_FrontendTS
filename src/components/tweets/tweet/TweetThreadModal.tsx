import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState, AppDispatch } from "@/store/store";
import { closeThreadModal } from "@/store/slices/tweetsSlice";
import { useTweetReplies, useTweetActions } from "@/hooks/tweets";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SocialUserAvatar, VerifiedBadge } from "@/components/shared/social";
import { TweetContent } from "./TweetContent";
import { TweetMediaGrid } from "./TweetMediaGrid";
import { TweetActionBar } from "../actions/TweetActionBar";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";
import { Send } from "lucide-react";

export const TweetThreadModal: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const activeTweetId = useSelector(
    (state: RootState) => state.tweets.activeThreadTweetId
  );
  const tweets = useSelector((state: RootState) => state.tweets.tweets);
  const currentUser = useSelector((state: RootState) => state.auth.user);

  const tweet = tweets.find((t) => t.id === activeTweetId);
  const { replies, isLoading, isSubmitting, addReply } =
    useTweetReplies(activeTweetId);
  const {
    toggleLike,
    toggleRepost,
    toggleBookmark,
    shareTweet,
  } = useTweetActions();

  const [replyText, setReplyText] = useState("");

  const isOpen = Boolean(activeTweetId && tweet);

  const handleClose = () => {
    dispatch(closeThreadModal());
    setReplyText("");
  };

  const handleReplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || isSubmitting) return;

    const ok = await addReply(replyText.trim());
    if (ok) {
      setReplyText("");
    }
  };

  if (!tweet) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="sm:max-w-xl max-h-[85vh] bg-card border-border p-0 rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        <DialogHeader className="p-4 border-b border-border/50 shrink-0">
          <DialogTitle className="text-base font-bold text-foreground">
            Post
          </DialogTitle>
        </DialogHeader>

        {/* Scrollable thread content */}
        <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-4">
          {/* Main Original Tweet */}
          <div className="space-y-3 pb-3 border-b border-border/50">
            {/* Author info */}
            <div className="flex items-center gap-3">
              <SocialUserAvatar
                avatarUrl={tweet.author.avatarUrl}
                username={tweet.author.username}
                name={tweet.author.displayName}
                size="default"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-sm text-foreground">
                    {tweet.author.displayName}
                  </span>
                  {tweet.author.isVerified && <VerifiedBadge size="sm" />}
                </div>
                <span className="text-xs text-muted-foreground">
                  {tweet.author.handle}
                </span>
              </div>
            </div>

            {/* Tweet body */}
            <div className="text-base">
              <TweetContent text={tweet.text} />
            </div>

            {/* Media */}
            <TweetMediaGrid media={tweet.media} />

            {/* Timestamp & Engagement details */}
            <div className="pt-2 text-xs text-muted-foreground border-t border-border/40 flex items-center gap-3">
              <span>{new Date(tweet.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
              <span>•</span>
              <span>{new Date(tweet.createdAt).toLocaleDateString()}</span>
              {tweet.viewsCount && (
                <>
                  <span>•</span>
                  <span><strong>{tweet.viewsCount.toLocaleString()}</strong> Views</span>
                </>
              )}
            </div>

            {/* Actions */}
            <div className="pt-2 border-t border-border/40">
              <TweetActionBar
                tweet={tweet}
                onReplyClick={() => {}}
                onRepostToggle={() => toggleRepost(tweet)}
                onLikeToggle={() => toggleLike(tweet)}
                onBookmarkToggle={() => toggleBookmark(tweet)}
                onShareClick={() => shareTweet(tweet)}
              />
            </div>
          </div>

          {/* Reply composer */}
          <form onSubmit={handleReplySubmit} className="flex gap-3 pt-1">
            <SocialUserAvatar
              avatarUrl={currentUser?.avatarUrl}
              username={currentUser?.username}
              size="sm"
              className="mt-1"
            />
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                placeholder={`Post your reply to ${tweet.author.handle}...`}
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="flex-1 rounded-full bg-muted/60 border border-input-border/50 px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <Button
                type="submit"
                size="sm"
                disabled={!replyText.trim() || isSubmitting}
                className="rounded-full px-4 font-semibold"
              >
                {isSubmitting ? (
                  <Spinner className="size-4 animate-spin" />
                ) : (
                  <>
                    <Send className="size-3.5 mr-1" />
                    Reply
                  </>
                )}
              </Button>
            </div>
          </form>

          {/* Replies Thread List */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider">
              Replies ({replies.length})
            </h4>

            {isLoading ? (
              <div className="py-6 flex justify-center">
                <Spinner className="size-5 text-primary animate-spin" />
              </div>
            ) : replies.length === 0 ? (
              <p className="text-xs text-muted-foreground py-4 text-center">
                No replies yet. Be the first to join the conversation!
              </p>
            ) : (
              <div className="divide-y divide-border/30">
                {replies.map((reply) => (
                  <div key={reply.id} className="flex gap-3 py-3">
                    <SocialUserAvatar
                      avatarUrl={reply.author.avatarUrl}
                      username={reply.author.username}
                      size="sm"
                      className="mt-0.5"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="font-bold text-xs text-foreground">
                          {reply.author.displayName}
                        </span>
                        {reply.author.isVerified && <VerifiedBadge size="sm" />}
                        <span className="text-[11px] text-muted-foreground">
                          {reply.author.handle}
                        </span>
                      </div>
                      <p className="text-sm text-foreground/90 break-words leading-relaxed">
                        {reply.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

