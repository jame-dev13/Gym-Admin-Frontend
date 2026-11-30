import { useModalContext } from "@/context/useModalContext";
import { useEditReply } from "@/features/comments/hooks/api/useMutateReply";
import { useMutationHandler } from "@/hooks/useMutationHandler";
import { useToastFactory } from "@/hooks/useToastFactory";
import { requireIds } from "@/utils/utils";

export const useEditReplyHandler = (commentId: string, replyId: string) => {
  const { showError, showSuccess } = useToastFactory();
  const { closeModal } = useModalContext();

  void requireIds({ id: commentId }, { id: replyId });

  const hook = useEditReply(commentId, replyId);

  return useMutationHandler({
    mutationHook: () => hook,
    payloadBuilder: (fd) => ({ comment: String(fd?.get("comment")) }),
    resultHandlers: {
      onSuccess: () => showSuccess("Reply edited with success."),
      onError: (err) => showError(`Could not edit the reply: ${err?.message}`),
      onSettled: closeModal,
    },
  });
};
