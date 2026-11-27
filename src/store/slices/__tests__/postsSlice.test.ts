import { describe, it, expect } from "vitest";
import postsReducer, {
  setPostsData,
  setFeedFilter,
  optimisticToggleLike,
  optimisticToggleSave,
  optimisticToggleFollow,
  addNewPost,
  openCommentsDrawer,
  closeCommentsDrawer,
  openLightbox,
  closeLightbox,
} from "../postsSlice";
import { MOCK_POSTS } from "@/mocks/posts/mockPosts";

describe("postsSlice reducers", () => {
  const initial = postsReducer(undefined, { type: "@@INIT" });

  it("should initialize with default state", () => {
    expect(initial.posts).toEqual([]);
    expect(initial.feedFilter).toBe("all");
    expect(initial.isLoading).toBe(false);
  });

  it("should set posts data correctly", () => {
    const state = postsReducer(
      initial,
      setPostsData({
        items: MOCK_POSTS,
        nextCursor: "post-2",
        hasMore: true,
      })
    );

    expect(state.posts.length).toBe(MOCK_POSTS.length);
    expect(state.hasMore).toBe(true);
    expect(state.nextCursor).toBe("post-2");
  });

  it("should set feed filter and reset cursor", () => {
    const withPosts = postsReducer(
      initial,
      setPostsData({ items: MOCK_POSTS, hasMore: true, nextCursor: "post-1" })
    );

    const state = postsReducer(withPosts, setFeedFilter("blogs"));
    expect(state.feedFilter).toBe("blogs");
    expect(state.posts).toEqual([]);
    expect(state.nextCursor).toBeNull();
  });

  it("should optimistically toggle like", () => {
    const withPosts = postsReducer(
      initial,
      setPostsData({
        items: [{ ...MOCK_POSTS[0], isLiked: false, likesCount: 5 }],
        hasMore: false,
      })
    );

    const liked = postsReducer(withPosts, optimisticToggleLike(MOCK_POSTS[0].id));
    expect(liked.posts[0].isLiked).toBe(true);
    expect(liked.posts[0].likesCount).toBe(6);

    const unliked = postsReducer(liked, optimisticToggleLike(MOCK_POSTS[0].id));
    expect(unliked.posts[0].isLiked).toBe(false);
    expect(unliked.posts[0].likesCount).toBe(5);
  });

  it("should optimistically toggle save", () => {
    const withPosts = postsReducer(
      initial,
      setPostsData({
        items: [{ ...MOCK_POSTS[0], isSaved: false, savesCount: 2 }],
        hasMore: false,
      })
    );

    const saved = postsReducer(withPosts, optimisticToggleSave(MOCK_POSTS[0].id));
    expect(saved.posts[0].isSaved).toBe(true);
    expect(saved.posts[0].savesCount).toBe(3);
  });

  it("should optimistically toggle author follow", () => {
    const authorId = MOCK_POSTS[0].author.id;
    const withPosts = postsReducer(
      initial,
      setPostsData({
        items: [
          {
            ...MOCK_POSTS[0],
            author: { ...MOCK_POSTS[0].author, isFollowing: false, followerCount: 50 },
          },
        ],
        hasMore: false,
      })
    );

    const followed = postsReducer(withPosts, optimisticToggleFollow(authorId));
    expect(followed.posts[0].author.isFollowing).toBe(true);
    expect(followed.posts[0].author.followerCount).toBe(51);
  });

  it("should add a new post to the top of feed", () => {
    const newPost = { ...MOCK_POSTS[0], id: "new-p-1", caption: "Brand new" };
    const state = postsReducer(initial, addNewPost(newPost));

    expect(state.posts.length).toBe(1);
    expect(state.posts[0].id).toBe("new-p-1");
  });

  it("should manage comments drawer and lightbox state", () => {
    const openCom = postsReducer(initial, openCommentsDrawer("p-123"));
    expect(openCom.activeCommentsPostId).toBe("p-123");

    const closeCom = postsReducer(openCom, closeCommentsDrawer());
    expect(closeCom.activeCommentsPostId).toBeNull();

    const openLb = postsReducer(
      initial,
      openLightbox({ url: "https://example.com/img.jpg", name: "Photo" })
    );
    expect(openLb.selectedMediaForLightbox?.url).toBe("https://example.com/img.jpg");

    const closeLb = postsReducer(openLb, closeLightbox());
    expect(closeLb.selectedMediaForLightbox).toBeNull();
  });
});

