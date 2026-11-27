export type {
  ViberReel,
  ViberCreator,
  ViberComment,
  ViberCommentReply,
  ViberFeedFilter,
  ViberPagination,
  ViberFeedResponse,
  ViberLikeResponse,
  ViberSaveResponse,
  ViberFollowResponse,
  ViberShareResponse,
  ViberAddCommentPayload,
  ViberCommentLikeResponse,
} from "@/types/viber";

export interface ViberApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  error?: string;
}

