import type { ListRendererConfig } from "@/components/list/listRendererConfig";
import type { ListItem } from "@/components/list/ListTypes";
import { CommentListItem } from "@/features/comments/components/CommentListItem";
import { CommentFooter } from "@/features/comments/components/CommentFooter";
import {
  useGetCommunityCommentPage,
  useGetCurrentCommentPage,
} from "@/features/comments/hooks/api/useFetchCurrentComments";
import type { CommentResponse } from "@/features/comments/types";

const commentCurrentListItem: ListItem<CommentResponse> = {
  render: (comment) => <CommentListItem comment={comment} />,
};

const commentListConfig: ListRendererConfig<CommentResponse> = {
  usePage: useGetCurrentCommentPage,
  item: commentCurrentListItem,
  title: "Comments",
  listOptions: {
    "aria-label": "Comments list",
    emptyMessage: "Comments not found..",
    getItemKey: (comment) => comment.commentId,
    gap: "md",
  },
  loadingMessage: "Loading comment's data",
  search: {
    enabled: true,
    placeholder: "Search in comments....",
  },
  sort: {
    properties: ["id", "from", "type", "creation"],
    initialSortBy: "creation",
    labels: {
      id: "Id",
      from: "From",
      type: "Type",
      creation: "CreatedAt",
    },
    initialDirection: "desc",
  },
  footer: ({ pagination, hasPages }) => (
    <CommentFooter pagination={pagination} hasPages={hasPages} />
  ),
};

export const getCommentListConfig = () => commentListConfig;

export const getCommunityCommentListConfig = () =>
  Object.seal({
    ...commentListConfig,
    usePage: useGetCommunityCommentPage,
    sort: undefined,
    search: undefined,
  });
