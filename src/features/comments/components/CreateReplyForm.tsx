import { CommandBtn, SubmitBtn } from "@/components/buttons/Buttons";
import { AppForm } from "@/components/form/AppForm";
import { Fieldset } from "@/components/form/Fieldset";
import { TextArea } from "@/components/text-area/TextArea";
import { useOptionalModalContext } from "@/context/useModalContext";
import { useCreateReplyHandler } from "@/features/comments/hooks/handlers/useCreateReplyHandler";
import { ArrowLeft } from "lucide-react";
import type { FC } from "react";

export type CreateReplyFormProps = {
  commentId: string;
  /** Runs when the form settles (success or error) and when Cancel is used. */
  onCancel?: () => void;
  /**
   * `modal` keeps the original stacked card. `inline` is the compact layout
   * used by the comment bar in list footers.
   */
  variant?: "modal" | "inline";
  formId?: string;
  className?: string;
};

export const CreateReplyForm: FC<CreateReplyFormProps> = ({
  commentId,
  onCancel,
  variant = "modal",
  formId = "create-reply-form",
  className = "",
}) => {
  const modal = useOptionalModalContext();
  const handleCancel = onCancel ?? modal?.closeModal;
  const { submit, error, isPending } = useCreateReplyHandler(
    commentId,
    handleCancel,
  );
  const isInline = variant === "inline";
  const replyFieldId = `${formId}-comment`;

  const fields = (
    <>
      <TextArea
        id={replyFieldId}
        textAreaName="comment"
        label="Reply"
        required
        rows={isInline ? 1 : 4}
        full={!isInline}
      />

      {error && (
        <p className="text-sm text-danger" aria-live="polite">
          {error.message}
        </p>
      )}
    </>
  );

  const actions = (
    <footer className="flex w-full flex-wrap items-center justify-end gap-2">
      <CommandBtn Icon={ArrowLeft} onClick={handleCancel} disabled={isPending}>
        Cancel
      </CommandBtn>

      <SubmitBtn
        isPending={isPending}
        disabled={isPending}
        pendingLabel="Making reply...."
        aria-label="Make reply button."
      >
        Make
      </SubmitBtn>
    </footer>
  );

  return (
    <AppForm
      id={formId}
      noValidate={isInline || undefined}
      onSubmit={submit}
      className={className}
    >
      {isInline ? (
        <fieldset className="flex w-full min-w-0 flex-col gap-2">
          <legend className="sr-only">Reply</legend>
          {fields}
        </fieldset>
      ) : (
        <Fieldset legend="Reply">{fields}</Fieldset>
      )}

      {actions}
    </AppForm>
  );
};

export default CreateReplyForm;
