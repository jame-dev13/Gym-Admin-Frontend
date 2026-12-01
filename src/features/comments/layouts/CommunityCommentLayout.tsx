import { ListRenderer } from "@/components/list/ListRenderer";
import { CommentVariantProvider } from "@/features/comments/context/CommentVariantProvider";
import { getCommunityCommentListConfig } from "@/features/comments/services/comments-list-config";

const CommunityCommentLayout = () => (
  <CommentVariantProvider>
    <ListRenderer config={getCommunityCommentListConfig()} />
  </CommentVariantProvider>
);

export default CommunityCommentLayout;
