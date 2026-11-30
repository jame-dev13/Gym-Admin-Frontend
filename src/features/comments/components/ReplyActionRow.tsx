import { ListRowActions } from "@/components/list/ListRowActions";
import { useModalContext } from "@/context/useModalContext";
import type { ReplyResponse } from "@/features/comments/types";
import type { RowAction } from "@/types/Types";
import { Pen, Trash2 } from "lucide-react";
import { lazy, type FC } from "react";

const LazyEditReplyForm = lazy(
  () => import("@/features/comments/components/EditReplyForm"),
);

const LazyRemoveReplyDialog = lazy(
  () => import("@/features/comments/components/RemoveReplyDialog"),
);

type ReplyActionRowProps = {
  reply: ReplyResponse;
  commentId: string;
};

export const ReplyActionRow: FC<ReplyActionRowProps> = ({
  commentId,
  reply,
}) => {
  const { openModal, isOpen } = useModalContext();
  const disabled = isOpen || !commentId || !reply;

  const actions: RowAction<ReplyResponse>[] = [
    {
      id: "edit-reply",
      label: "Edit reply",
      Icon: Pen,
      disabled,
      onSelect: (current) => {
        openModal({
          data: current,
          render: (reply) => (
            <LazyEditReplyForm commentId={commentId} reply={reply} />
          ),
          title: "Edit Reply",
          description: `Edit reply content.`,
          size: "md",
        });
      },
    },
    {
      id: "remove-reply",
      label: "Remove reply",
      Icon: Trash2,
      destructive: true,
      disabled,
      onSelect: () => {
        openModal({
          data: reply,
          render: (reply) => (
            <LazyRemoveReplyDialog commentId={commentId} replyId={reply.replyId} />
          ),
          title: "Remove Reply",
          description: `Remove comment reply.`,
          size: "md",
        });
      },
    },
  ];

  return <ListRowActions row={reply} actions={actions} />;
};
