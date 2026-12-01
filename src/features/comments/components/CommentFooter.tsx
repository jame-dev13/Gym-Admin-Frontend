import { CommentBar } from "@/features/comments/components/CommentBar";
import { useCommentVariantContext } from "@/features/comments/context/useCommentVariantContext";
import { useState, type FC, type ReactNode } from "react";

export type CommentFooterProps = {
  /** Pagination node supplied by `ListLayout` through the footer render prop. */
  pagination: ReactNode;
  hasPages: boolean;
};

/**
 * Comments list footer.
 *
 * The inline comment/reply bar and the pagination share the same row. While
 * the bar is expanded (either from its own toggle or from a reply action),
 * pagination yields the space so the form can grow without competing for it.
 */
export const CommentFooter: FC<CommentFooterProps> = ({
  pagination,
  hasPages,
}) => {
  const [isBarOpen, setIsBarOpen] = useState(() => false);
  const { variant } = useCommentVariantContext();
  const isOpen = isBarOpen || variant.type === "reply";

  return (
    <div className="flex w-full min-w-0 flex-col gap-2 sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1">
        <CommentBar onOpenChange={setIsBarOpen} />
      </div>

      {hasPages && !isOpen && pagination}
    </div>
  );
};

export default CommentFooter;
