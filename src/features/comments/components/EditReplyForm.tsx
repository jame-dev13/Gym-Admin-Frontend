import { CommandBtn, SubmitBtn } from "@/components/buttons/Buttons";
import { AppForm } from "@/components/form/AppForm";
import { Fieldset } from "@/components/form/Fieldset";
import { TextArea } from "@/components/text-area/TextArea";
import { useModalContext } from "@/context/useModalContext";
import { useEditReplyHandler } from "@/features/comments/hooks/handlers/useEditReplyHandler";
import type { ReplyResponse } from "@/features/comments/types";
import type { FC } from "react";

type EditReplyFormProps = {
  commentId: string;
  reply: ReplyResponse;
};

const EditReplyForm: FC<EditReplyFormProps> = ({ commentId, reply }) => {
  const { closeModal } = useModalContext();
  const { submit, isPending } = useEditReplyHandler(commentId, reply.replyId);
  
  return (
    <AppForm onSubmit={submit}>
      <Fieldset legend="Reply">
        <TextArea
          id={"edit-reply-text-field"}
          defaultValue={reply.replyText}
          textAreaName={"comment"}
          rows={3}
          required={true}
        />
      </Fieldset>
      <SubmitBtn
        disabled={isPending}
        isPending={isPending}
        pendingLabel={"Editing reply...."}
        aria-label={"Edit reply button."}
      >
        Edit
      </SubmitBtn>
      <CommandBtn onClick={closeModal} aria-label={"Close modal button"}>
        Cancel
      </CommandBtn>
    </AppForm>
  );
};

export default EditReplyForm;
