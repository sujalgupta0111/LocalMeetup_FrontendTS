import { describe, it, expect } from "vitest";
import tweetsReducer, {
  setTweetsData,
  setFeedFilter,
  optimisticToggleLike,
  optimisticToggleRepost,
  optimisticToggleBookmark,
  addNewTweet,
  openThreadModal,
  closeThreadModal,
} from "../tweetsSlice";
import { MOCK_TWEETS } from "@/mocks/tweets/mockTweets";

describe("tweetsSlice reducers", () => {
  const initial = tweetsReducer(undefined, { type: "@@INIT" });

  it("should initialize with default state", () => {
    expect(initial.tweets).toEqual([]);
    expect(initial.feedFilter).toBe("for-you");
    expect(initial.activeThreadTweetId).toBeNull();
  });

  it("should set tweets data correctly", () => {
    const state = tweetsReducer(
      initial,
      setTweetsData({
        items: MOCK_TWEETS,
        nextCursor: "tweet-2",
        hasMore: true,
      })
    );

    expect(state.tweets.length).toBe(MOCK_TWEETS.length);
    expect(state.hasMore).toBe(true);
    expect(state.nextCursor).toBe("tweet-2");
  });

  it("should change feed filter and reset timeline", () => {
    const withTweets = tweetsReducer(
      initial,
      setTweetsData({ items: MOCK_TWEETS, hasMore: true, nextCursor: "tweet-1" })
    );

    const state = tweetsReducer(withTweets, setFeedFilter("following"));
    expect(state.feedFilter).toBe("following");
    expect(state.tweets).toEqual([]);
    expect(state.nextCursor).toBeNull();
  });

  it("should toggle like on a tweet", () => {
    const withTweets = tweetsReducer(
      initial,
      setTweetsData({
        items: [{ ...MOCK_TWEETS[0], isLiked: false, likesCount: 100 }],
        hasMore: false,
      })
    );

    const liked = tweetsReducer(
      withTweets,
      optimisticToggleLike(MOCK_TWEETS[0].id)
    );
    expect(liked.tweets[0].isLiked).toBe(true);
    expect(liked.tweets[0].likesCount).toBe(101);

    const unliked = tweetsReducer(
      liked,
      optimisticToggleLike(MOCK_TWEETS[0].id)
    );
    expect(unliked.tweets[0].isLiked).toBe(false);
    expect(unliked.tweets[0].likesCount).toBe(100);
  });

  it("should toggle repost on a tweet", () => {
    const withTweets = tweetsReducer(
      initial,
      setTweetsData({
        items: [{ ...MOCK_TWEETS[0], isReposted: false, repostsCount: 10 }],
        hasMore: false,
      })
    );

    const reposted = tweetsReducer(
      withTweets,
      optimisticToggleRepost(MOCK_TWEETS[0].id)
    );
    expect(reposted.tweets[0].isReposted).toBe(true);
    expect(reposted.tweets[0].repostsCount).toBe(11);
  });

  it("should toggle bookmark on a tweet", () => {
    const withTweets = tweetsReducer(
      initial,
      setTweetsData({
        items: [{ ...MOCK_TWEETS[0], isBookmarked: false, bookmarksCount: 5 }],
        hasMore: false,
      })
    );

    const bookmarked = tweetsReducer(
      withTweets,
      optimisticToggleBookmark(MOCK_TWEETS[0].id)
    );
    expect(bookmarked.tweets[0].isBookmarked).toBe(true);
    expect(bookmarked.tweets[0].bookmarksCount).toBe(6);
  });

  it("should add a new tweet to the top of feed", () => {
    const newTweet = { ...MOCK_TWEETS[0], id: "new-t-1", text: "Fresh tweet!" };
    const state = tweetsReducer(initial, addNewTweet(newTweet));

    expect(state.tweets.length).toBe(1);
    expect(state.tweets[0].id).toBe("new-t-1");
  });

  it("should manage thread modal state", () => {
    const opened = tweetsReducer(initial, openThreadModal("tweet-1"));
    expect(opened.activeThreadTweetId).toBe("tweet-1");

    const closed = tweetsReducer(opened, closeThreadModal());
    expect(closed.activeThreadTweetId).toBeNull();
  });
});
