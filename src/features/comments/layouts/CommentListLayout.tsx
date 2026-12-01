import { ListRenderer } from "@/components/list/ListRenderer";
import { CommentVariantProvider } from "@/features/comments/context/CommentVariantProvider";
import { getCommentListConfig } from "@/features/comments/services/comments-list-config";

export const CommentListLayout = () => (
  <CommentVariantProvider>
    <ListRenderer config={getCommentListConfig()} />
  </CommentVariantProvider>
);
