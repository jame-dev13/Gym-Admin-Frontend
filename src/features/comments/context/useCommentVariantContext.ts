import React, { useContext } from "react";

export type CommentVariant =
  | { type: "comment" }
  | { type: "reply"; commentId: string };

export type CommentVariantContextType = {
  variant: CommentVariant;
  toggleToComment: VoidFunction;
  toggleToReply: (commentId: string) => void;
};

export const CommentVariantContent =
  React.createContext<CommentVariantContextType | null>(null);

export const useCommentVariantContext = () => {
  const ctx = useContext(CommentVariantContent);
  if (!ctx) {
    throw new Error("CommentVarianProvider is required but not found.");
  }
  return ctx;
};

/**
 * Non-throwing variant used by item-level controls that may render outside the
 * list provider (for example, isolated component tests).
 */
export const useOptionalCommentVariantContext = () =>
  useContext(CommentVariantContent);
