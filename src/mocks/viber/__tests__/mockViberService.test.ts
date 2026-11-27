import { describe, it, expect, beforeEach } from "vitest";
import { mockViberService } from "../mockViberService";

describe("mockViberService", () => {
  beforeEach(() => {
    mockViberService.resetStore();
  });

  it("should fetch feed with default pagination", async () => {
    const res = await mockViberService.getFeed("for-you", null, 3);
    expect(res.items.length).toBe(3);
    expect(res.hasMore).toBe(true);
    expect(res.nextCursor).toBe(res.items[2].id);
  });

  it("should filter feed by trending (sorted by likes)", async () => {
    const res = await mockViberService.getFeed("trending", null, 5);
    expect(res.items.length).toBeGreaterThan(0);
    for (let i = 0; i < res.items.length - 1; i++) {
      expect(res.items[i].likesCount).toBeGreaterThanOrEqual(
        res.items[i + 1].likesCount
      );
    }
  });

  it("should like and unlike reel", async () => {
    const feed = await mockViberService.getFeed("for-you", null, 1);
    const target = feed.items[0];
    const initialLikes = target.likesCount;
    const initialLiked = Boolean(target.isLiked);

    const res1 = await mockViberService.likeReel(target.id);
    expect(res1.isLiked).toBe(!initialLiked);
    expect(res1.likesCount).toBe(initialLikes + (!initialLiked ? 1 : -1));

    const res2 = await mockViberService.likeReel(target.id);
    expect(res2.isLiked).toBe(initialLiked);
    expect(res2.likesCount).toBe(initialLikes);
  });

  it("should save and unsave reel", async () => {
    const feed = await mockViberService.getFeed("for-you", null, 1);
    const target = feed.items[0];
    const initialSaved = Boolean(target.isSaved);

    const res1 = await mockViberService.saveReel(target.id);
    expect(res1.isSaved).toBe(!initialSaved);

    const res2 = await mockViberService.saveReel(target.id);
    expect(res2.isSaved).toBe(initialSaved);
  });

  it("should add and delete comment", async () => {
    const feed = await mockViberService.getFeed("for-you", null, 1);
    const target = feed.items[0];

    const newComment = await mockViberService.addComment(
      {
        reelId: target.id,
        content: "Awesome test reel!",
      },
      {
        id: "tester-1",
        username: "testuser",
      }
    );

    expect(newComment.content).toBe("Awesome test reel!");
    expect(newComment.user.username).toBe("testuser");

    const comments = await mockViberService.getComments(target.id);
    expect(comments.some((c) => c.id === newComment.id)).toBe(true);

    await mockViberService.deleteComment(target.id, newComment.id);
    const afterDelete = await mockViberService.getComments(target.id);
    expect(afterDelete.some((c) => c.id === newComment.id)).toBe(false);
  });
});
