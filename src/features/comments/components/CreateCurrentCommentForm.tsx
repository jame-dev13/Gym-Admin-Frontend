import { CommandBtn, SubmitBtn } from "@/components/buttons/Buttons";
import { AppForm } from "@/components/form/AppForm";
import { Fieldset } from "@/components/form/Fieldset";
import { CommentTextArea } from "@/features/comments/components/CommentTextArea";
import { RatingCommentMeter } from "@/features/comments/components/RatingCommentMeter";
import { SelectCommentType } from "@/features/comments/components/SelectCommentType";
import { useCreateCurrentCommentHandler } from "@/features/comments/hooks/handlers/useCreateCurrentCommentHandler";
import { ArrowLeft, MessageSquarePlus } from "lucide-react";
import type { FC } from "react";

export type CreateCurrentCommentFormProps = {
  onCancel?: () => void;
  variant?: "modal" | "inline";
  formId?: string;
  className?: string;
};

export const CreateCurrentCommentForm: FC<CreateCurrentCommentFormProps> = ({
  onCancel,
  variant = "modal",
  formId = "create-current-comment-form",
  className = "",
}) => {
  const { submit, error, isPending } = useCreateCurrentCommentHandler(onCancel);

  const isInline = variant === "inline";

  return (
    <AppForm id={formId} noValidate onSubmit={submit} className={className}>
      {isInline ? (
        <fieldset className="flex w-full min-w-0 flex-col gap-3">
          <legend className="sr-only">New comment</legend>

          <CommentTextArea id={`${formId}-comment`} rows={2} />

          {/* One toolbar keeps the composer short: metadata on the left,
              actions on the right, stacking only on narrow screens. */}
          <div className="flex min-w-0 flex-col gap-3 tab:flex-row tab:flex-wrap tab:items-end">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end">
              <SelectCommentType
                className="min-w-0 sm:w-40 sm:shrink-0"
                disabled={isPending}
              />
              <RatingCommentMeter
                className="min-w-0 sm:w-64 sm:shrink-0"
                disabled={isPending}
              />
            </div>

            <CommentFormActions
              onCancel={onCancel}
              isPending={isPending}
              isInline
              className="tab:ml-auto"
            />
          </div>

          <CommentFormError error={error?.message} />
        </fieldset>
      ) : (
        <>
          <fieldset className="w-full">
            <Fieldset legend="New comment">
              <CommentFormFields formId={formId} isPending={isPending} />
            </Fieldset>
          </fieldset>

          <CommentFormError error={error?.message} />

          <CommentFormActions
            onCancel={onCancel}
            isPending={isPending}
            isInline={false}
          />
        </>
      )}
    </AppForm>
  );
};

type CommentFormFieldsProps = {
  formId: string;
  isPending: boolean;
};

const CommentFormFields: FC<CommentFormFieldsProps> = ({
  formId,
  isPending,
}) => {
  return (
    <div className="flex w-full flex-col gap-3">
      <CommentTextArea id={`${formId}-comment`} rows={4} />

      <div className="flex flex-col gap-3">
        <SelectCommentType disabled={isPending} />
        <RatingCommentMeter disabled={isPending} />
      </div>
    </div>
  );
};

type CommentFormActionsProps = {
  onCancel?: () => void;
  isPending: boolean;
  isInline: boolean;
  className?: string;
};

const CommentFormActions: FC<CommentFormActionsProps> = ({
  onCancel,
  isPending,
  isInline,
  className = "",
}) => {
  return (
    <footer
      className={[
        "flex w-full flex-wrap items-center justify-end gap-2",
        isInline ? "tab:w-auto" : "",
        className,
      ].join(" ")}
    >
      <CommandBtn Icon={ArrowLeft} onClick={onCancel} disabled={isPending}>
        Cancel
      </CommandBtn>

      <SubmitBtn
        Icon={MessageSquarePlus}
        isPending={isPending}
        disabled={isPending}
        pendingLabel="Creating..."
        aria-label="Comment create form submit button"
      >
        Create comment
      </SubmitBtn>
    </footer>
  );
};

type CommentFormErrorProps = {
  error?: string;
};

const CommentFormError: FC<CommentFormErrorProps> = ({ error }) => {
  if (!error) return null;

  return (
    <p className="text-sm text-danger" aria-live="polite">
      {error}
    </p>
  );
};
