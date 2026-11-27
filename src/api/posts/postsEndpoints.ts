export const POSTS_ENDPOINTS = {
  feed: "/posts/feed",
  postById: (id: string) => `/posts/${id}`,
  likePost: (id: string) => `/posts/${id}/like`,
  savePost: (id: string) => `/posts/${id}/save`,
  sharePost: (id: string) => `/posts/${id}/share`,
  comments: (postId: string) => `/posts/${postId}/comments`,
  commentById: (postId: string, commentId: string) =>
    `/posts/${postId}/comments/${commentId}`,
  likeComment: (postId: string, commentId: string) =>
    `/posts/${postId}/comments/${commentId}/like`,
  followAuthor: (authorId: string) => `/posts/authors/${authorId}/follow`,
  createPost: "/posts",
} as const;

