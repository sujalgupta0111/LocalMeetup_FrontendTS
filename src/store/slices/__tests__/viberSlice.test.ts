import { describe, it, expect } from "vitest";
import viberReducer, {
  setFeedData,
  setActiveIndex,
  toggleMute,
  togglePlayPause,
  optimisticToggleLike,
  optimisticToggleSave,
  optimisticToggleFollow,
  incrementCommentCount,
  decrementCommentCount,
  openCommentsDrawer,
  closeCommentsDrawer,
} from "../viberSlice";
import { MOCK_REELS } from "@/mocks/viber/mockReels";

describe("viberSlice reducers", () => {
  const initial = viberReducer(undefined, { type: "@@INIT" });

  it("should initialize with default state", () => {
    expect(initial.reels).toEqual([]);
    expect(initial.activeIndex).toBe(0);
    expect(initial.isMuted).toBe(true);
    expect(initial.isPlaying).toBe(true);
    expect(initial.feedFilter).toBe("for-you");
  });

  it("should set feed data correctly", () => {
    const state = viberReducer(
      initial,
      setFeedData({
        items: MOCK_REELS,
        nextCursor: "reel-3",
        hasMore: true,
      })
    );

    expect(state.reels.length).toBe(MOCK_REELS.length);
    expect(state.activeIndex).toBe(0);
    expect(state.activeReelId).toBe(MOCK_REELS[0].id);
    expect(state.hasMore).toBe(true);
    expect(state.nextCursor).toBe("reel-3");
  });

  it("should toggle mute and play/pause", () => {
    let state = viberReducer(initial, toggleMute());
    expect(state.isMuted).toBe(false);

    state = viberReducer(state, togglePlayPause());
    expect(state.isPlaying).toBe(false);
  });

  it("should change active index clamped to bounds", () => {
    const withReels = viberReducer(
      initial,
      setFeedData({
        items: MOCK_REELS,
        hasMore: false,
      })
    );

    const stateNext = viberReducer(withReels, setActiveIndex(2));
    expect(stateNext.activeIndex).toBe(2);
    expect(stateNext.activeReelId).toBe(MOCK_REELS[2].id);

    // Out of bounds high
    const stateHigh = viberReducer(withReels, setActiveIndex(999));
    expect(stateHigh.activeIndex).toBe(MOCK_REELS.length - 1);
  });

  it("should optimistically toggle like and update likes count", () => {
    const withReels = viberReducer(
      initial,
      setFeedData({
        items: [
          {
            ...MOCK_REELS[0],
            isLiked: false,
            likesCount: 10,
          },
        ],
        hasMore: false,
      })
    );

    const likedState = viberReducer(
      withReels,
      optimisticToggleLike(MOCK_REELS[0].id)
    );
    expect(likedState.reels[0].isLiked).toBe(true);
    expect(likedState.reels[0].likesCount).toBe(11);

    const unlikedState = viberReducer(
      likedState,
      optimisticToggleLike(MOCK_REELS[0].id)
    );
    expect(unlikedState.reels[0].isLiked).toBe(false);
    expect(unlikedState.reels[0].likesCount).toBe(10);
  });

  it("should optimistically toggle save", () => {
    const withReels = viberReducer(
      initial,
      setFeedData({
        items: [
          {
            ...MOCK_REELS[0],
            isSaved: false,
            savesCount: 5,
          },
        ],
        hasMore: false,
      })
    );

    const savedState = viberReducer(
      withReels,
      optimisticToggleSave(MOCK_REELS[0].id)
    );
    expect(savedState.reels[0].isSaved).toBe(true);
    expect(savedState.reels[0].savesCount).toBe(6);
  });

  it("should optimistically toggle creator follow", () => {
    const creatorId = MOCK_REELS[0].creator.id;
    const withReels = viberReducer(
      initial,
      setFeedData({
        items: [
          {
            ...MOCK_REELS[0],
            creator: {
              ...MOCK_REELS[0].creator,
              isFollowing: false,
              followerCount: 100,
            },
          },
        ],
        hasMore: false,
      })
    );

    const followedState = viberReducer(
      withReels,
      optimisticToggleFollow(creatorId)
    );
    expect(followedState.reels[0].creator.isFollowing).toBe(true);
    expect(followedState.reels[0].creator.followerCount).toBe(101);
  });

  it("should increment and decrement comment counts", () => {
    const reelId = MOCK_REELS[0].id;
    const withReels = viberReducer(
      initial,
      setFeedData({
        items: [{ ...MOCK_REELS[0], commentsCount: 5 }],
        hasMore: false,
      })
    );

    const incState = viberReducer(withReels, incrementCommentCount(reelId));
    expect(incState.reels[0].commentsCount).toBe(6);

    const decState = viberReducer(incState, decrementCommentCount(reelId));
    expect(decState.reels[0].commentsCount).toBe(5);
  });

  it("should open and close comments drawer", () => {
    const openState = viberReducer(initial, openCommentsDrawer("reel-123"));
    expect(openState.activeCommentsReelId).toBe("reel-123");

    const closeState = viberReducer(openState, closeCommentsDrawer());
    expect(closeState.activeCommentsReelId).toBeNull();
  });
});

