import type { Identifiable } from "@/types/Types";

/**
 * Backend-defined comment category.
 */
export type CommentType = "OPINION" | "SUGGESTION" | "CRITIC";

export type CommentResponse = Readonly<{
  commentId: string;
  from: string;
  comment: string;
  commentType: CommentType;
  rate: number | null;
  createdAt: string;
  editedAt: string | null;
  hasReplies: boolean;
  isOwner: boolean;
}>;

export type CommentRequest = Readonly<{
  comment: string;
  commentType: CommentType;
  rate: number | null;
}>;

export type ReplyResponse = Readonly<{
  replyId: string;
  replyFrom: string;
  replyText: string;
  createdAt: string;
  editedAt: string;
  isOwner: boolean;
}>;

export type ReplyRequest = Readonly<{
  comment: string;
}>

/**
 * Any comment rendered by the list layer, regardless of whether it belongs to
 * the current user (current domain) or to the community feed.
 */
export type CommentRow = CommentResponse;

export type CommentTableRow<T = CommentRow> = T & Identifiable;
