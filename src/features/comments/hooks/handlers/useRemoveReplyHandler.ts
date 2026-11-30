import { useModalContext } from "@/context/useModalContext";
import { useRemoveReply } from "@/features/comments/hooks/api/useMutateReply";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import { useToastFactory } from "@/hooks/useToastFactory";
import { requireIds } from "@/utils/utils";

export const useRemoveReplyHandler = (commentId: string, replyId: string) => {
  const { showError, showSuccess } = useToastFactory();
  const { closeModal } = useModalContext();

  void requireIds({ id: commentId }, { id: replyId });

  const hook = useRemoveReply(commentId, replyId);

  return useMutationHandler({
    mutationHook: () => hook,
    resultHandlers: {
      onSuccess: () => showSuccess("Reply removed with success."),
      onError: (err) => showError(`Could not remove the reply: ${err?.message}`),
      onSettled: closeModal
    },
  });

}