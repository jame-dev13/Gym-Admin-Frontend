import { ArrowLeft, PencilLine, Save } from "lucide-react";
import type { FC } from "react";
import { CommandBtn, SubmitBtn } from "@/components/buttons/Buttons";
import { AppForm } from "@/components/form/AppForm";
import { SectionCard } from "@/features/current/components/SectionCard";
import { useUpdateCurrentUserInfoHandler } from "@/features/current/hooks/handlers/useUpdateCurrentUserInfoHandler";
import { getUpdateCurrentFormConfig } from "@/features/current/services/current-user-form-config";
import type { CurrentUserResponse } from "@/features/current/types";

type CurrentUserEditFormProps = {
  user: CurrentUserResponse;
  onCancel: () => void;
  onExit: () => void;
};

const config = getUpdateCurrentFormConfig();

export const CurrentUserEditForm: FC<CurrentUserEditFormProps> = ({
  user,
  onCancel,
  onExit,
}) => {
  const { submit, error, isPending } = useUpdateCurrentUserInfoHandler(onExit);
  const errorMessage =
    error?.message || "Could not update your information. Please try again.";

  return (
    <SectionCard
      title="Edit profile"
      description="Update your account details. Leave the password blank to keep your current one."
      Icon={PencilLine}
    >
      <AppForm noValidate={true} onSubmit={submit}>
        <div className="grid gap-5 sm:grid-cols-2">
          {config.map(({ Field, label, key, required, name, getValue }) => (
            <div
              key={key}
              className={name === "password" ? "sm:col-span-2" : undefined}
            >
              <Field
                labelText={label}
                required={required}
                name={name}
                defaultValue={getValue?.(user) ?? ""}
              />

              {name === "password" && (
                <p className="mt-1 text-xs leading-relaxed text-text-tertiary">
                  Leave blank to keep your current password.
                </p>
              )}
            </div>
          ))}
        </div>

        {error && (
          <p
            role="alert"
            aria-live="polite"
            className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 text-sm text-danger"
          >
            {errorMessage}
          </p>
        )}

        <footer className="flex flex-col-reverse gap-2 border-t border-border pt-4 sm:flex-row sm:justify-end">
          <CommandBtn
            Icon={ArrowLeft}
            title="Cancel"
            disabled={isPending}
            aria-label="Cancel update current info form button"
            onClick={onCancel}
            className="w-full sm:w-auto"
          >
            Cancel
          </CommandBtn>
          <SubmitBtn
            Icon={Save}
            disabled={isPending}
            pendingLabel="Saving..."
            isPending={isPending}
            aria-label="Submit form update current info button."
            className="w-full sm:w-auto"
          >
            Save changes
          </SubmitBtn>
        </footer>
      </AppForm>
    </SectionCard>
  );
};

export default CurrentUserEditForm;
