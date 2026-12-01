import type { PropsWithChildren } from "@/components/form/FormTypes";
import {
  CommentVariantContent,
  type CommentVariant,
} from "@/features/comments/context/useCommentVariantContext";
import { useCallback, useMemo, useState } from "react";

export const CommentVariantProvider = ({ children }: PropsWithChildren) => {
  const [variant, setVariant] = useState<CommentVariant>({ type: "comment" });

  const toggleToComment = useCallback(
    () => setVariant({ type: "comment" }),
    [],
  );
  const toggleToReply = useCallback(
    (commentId: string) => setVariant({ type: "reply", commentId }),
    [],
  );

  const ctxValue = useMemo(
    () => ({
      variant,
      toggleToComment,
      toggleToReply,
    }),
    [variant, toggleToComment, toggleToReply],
  );

  return (
    <CommentVariantContent.Provider value={ctxValue}>
      {children}
    </CommentVariantContent.Provider>
  );
};
