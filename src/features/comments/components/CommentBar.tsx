import { CreateCurrentCommentForm } from "@/features/comments/components/CreateCurrentCommentForm";
import { CreateReplyForm } from "@/features/comments/components/CreateReplyForm";
import { useCommentVariantContext } from "@/features/comments/context/useCommentVariantContext";
import { Plus } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type FC,
  type KeyboardEvent,
} from "react";

type CommentBarProps = {
  className?: string;
  /** Reports the local open state so a host footer can reflow around the bar. */
  onOpenChange?: (open: boolean) => void;
};

const triggerStyles = [
  "group flex min-w-0 items-center gap-2.5",
  "rounded-xl border border-dashed border-border bg-surface-raised/40 px-3 py-2",
  "text-left transition-colors duration-200",
  "hover:border-accent/60 hover:bg-surface-over/50",
  "focus-visible:outline-none",
  "focus-visible:ring-2 focus-visible:ring-accent",
  "focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
  "motion-reduce:transition-none",
].join(" ");

const composerStyles = [
  "animate-fade-in-scale w-full min-w-0 rounded-xl tab:max-w-3xl",
  "border border-border bg-surface-raised px-3 pb-3 pt-4 shadow-sm",
  "transition-colors duration-200",
  "focus-within:border-accent/60 focus-within:ring-1 focus-within:ring-accent/20",
  "motion-reduce:animate-none",
].join(" ");

export const CommentBar: FC<CommentBarProps> = ({
  className = "",
  onOpenChange,
}) => {
  const [open, setOpen] = useState(() => false);
  const formId = useId();
  const panelId = `${formId}-panel`;
  const { variant, toggleToComment } = useCommentVariantContext();
  const triggerRef = useRef<HTMLButtonElement>(null);
  const composerRef = useRef<HTMLDivElement>(null);
  const wasOpenRef = useRef(false);

  const isReply = variant.type === "reply";
  const isOpen = open || isReply;
  const variantKey = isReply ? `reply:${variant.commentId}` : "comment";

  const handleOpen = () => {
    setOpen(true);
    onOpenChange?.(true);
  };

  const handleClose = () => {
    setOpen(false);
    onOpenChange?.(false);

    if (isReply) {
      toggleToComment();
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Escape" || event.defaultPrevented) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();
    handleClose();
  };

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      const field =
        composerRef.current?.querySelector<HTMLTextAreaElement>("textarea");
      field?.focus();
      return;
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen, variantKey]);

  return (
    <div className={`w-full min-w-0 ${className}`}>
      {!isOpen && (
        <button
          ref={triggerRef}
          type="button"
          onClick={handleOpen}
          aria-expanded={false}
          aria-controls={panelId}
          className={triggerStyles}
        >
          <span
            aria-hidden="true"
            className={[
              "inline-flex size-6 shrink-0 items-center justify-center rounded-full",
              "bg-surface-over text-text-tertiary",
              "transition-colors duration-200",
              "group-hover:bg-accent/10 group-hover:text-accent",
            ].join(" ")}
          >
            <Plus size={14} />
          </span>

          <span className="min-w-0 flex-1 truncate text-sm text-text-secondary transition-colors duration-200 group-hover:text-text-primary">
            Add a comment…
          </span>
        </button>
      )}

      <div id={panelId}>
        {isOpen && (
          <div
            ref={composerRef}
            onKeyDown={handleKeyDown}
            className={composerStyles}
          >
            {isReply ? (
              <CreateReplyForm
                key={variant.commentId}
                variant="inline"
                commentId={variant.commentId}
                formId={formId}
                onCancel={handleClose}
              />
            ) : (
              <CreateCurrentCommentForm
                variant="inline"
                formId={formId}
                onCancel={handleClose}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
};
