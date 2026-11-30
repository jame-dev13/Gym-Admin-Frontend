import { ConfirmDialog } from '@/components/confirm-dialog/ConfirmDialog';
import { useModalContext } from '@/context/useModalContext';
import { useRemoveReplyHandler } from '@/features/comments/hooks/handlers/useRemoveReplyHandler';
import { type FC } from 'react'

type RemoveReplyDialogProps = {
  commentId: string;
  replyId: string;
}

const RemoveReplyDialog: FC<RemoveReplyDialogProps> = ({ commentId, replyId }) => {
  const { isPending, submit, error } = useRemoveReplyHandler(commentId, replyId);
  const { closeModal } = useModalContext();
  return (
    <ConfirmDialog
      title={"Remove Reply Confirmation"}
      description={"¿You sure you want to remove your reply from this comment?."}
      isPending={isPending}
      confirmLabel={"Remove"}
      onConfirmSubmit={submit}
      pendingLabel={"Removing..."}
      cancelLabel={"Back"}
      error={error?.message}
      onCancel={closeModal}
      tone={"destructive"}
      confirmDisabled={isPending}
      confirmAriaLabel={"Confirm removing reply."}
    />
  );
};

export default RemoveReplyDialog;