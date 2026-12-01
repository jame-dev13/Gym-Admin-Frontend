import { Pencil, ShieldCheck, UserRound } from "lucide-react";
import { CommandBtn } from "@/components/buttons/Buttons";
import { SectionCard } from "@/features/current/components/SectionCard";
import { useFetchCurrentUserInfo } from "@/features/current/hooks/useFetchCurrent";
import type { CurrentUserResponse } from "@/features/current/types";

export type CurrentUserSectionCardProps = Readonly<{
  onEdit?: (user: CurrentUserResponse) => void;
  className?: string;
}>;

const getInitial = (user?: CurrentUserResponse | null) => {
  const source = (user?.name ?? "").trim() || (user?.email ?? "").trim();
  return source.charAt(0).toUpperCase() || "?";
};

const CurrentUserSummary = ({ user }: { user: CurrentUserResponse }) => {
  const roles = user?.roles ?? [];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center gap-4">
        <span
          aria-hidden="true"
          className="inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 text-xl font-semibold text-accent"
        >
          {getInitial(user)}
        </span>

        <div className="min-w-0">
          <p className="truncate text-lg font-semibold tracking-tight text-text-primary">
            {user?.name?.trim() || "Unnamed account"}
          </p>
          <p className="truncate text-sm text-text-secondary">
            {user?.email?.trim() || "No email available"}
          </p>
        </div>
      </div>

      <div className="border-t border-border pt-4">
        <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-text-tertiary">
          <ShieldCheck size={13} aria-hidden="true" />
          Roles
        </p>

        {roles.length > 0 ? (
          <ul aria-label="Assigned roles" className="mt-2 flex flex-wrap gap-2">
            {roles.map((role, index) => (
              <li
                key={role ?? index}
                className="rounded-md border border-border bg-surface-over px-2.5 py-1 text-xs font-medium text-text-secondary"
              >
                {role || "Unnamed role"}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-text-secondary">No roles assigned</p>
        )}
      </div>
    </div>
  );
};

export const CurrentUserSectionCard = ({
  onEdit,
  className,
}: CurrentUserSectionCardProps) => {
  const { data, error, isLoading } = useFetchCurrentUserInfo(true);
  const user = data?.data;
  const errorMessage =
    error?.message || "Could not load your profile information.";

  return (
    <SectionCard
      title="Personal information"
      description="Your account identity and the access granted to it."
      Icon={UserRound}
      isLoading={isLoading}
      errorMessage={!user && error ? errorMessage : null}
      emptyMessage="No personal information available."
      className={className}
      actions={
        user && onEdit ? (
          <CommandBtn
            Icon={Pencil}
            title="Edit current user information"
            aria-label="Edit current user information"
            onClick={() => onEdit(user)}
          >
            Edit
          </CommandBtn>
        ) : undefined
      }
    >
      {user && <CurrentUserSummary user={user} />}
    </SectionCard>
  );
};

export default CurrentUserSectionCard;
