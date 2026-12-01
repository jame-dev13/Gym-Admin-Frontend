import { Select } from "@/components/input/Select";
import { COMMENT_TYPE_OPTIONS } from "@/features/comments/services/comment-form-config";
import type { CommentType } from "@/features/comments/types";
import type { FC } from "react";

export type SelectCommentTypeProps = {
  id?: string;
  name?: string;
  label?: string;
  defaultValue?: CommentType;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  "aria-label"?: string;
};

/**
 * Domain selector for the backend comment categories. It owns the available
 * options so forms only need to render it.
 */
export const SelectCommentType: FC<SelectCommentTypeProps> = ({
  id,
  name = "commentType",
  label = "Type",
  defaultValue,
  required = true,
  disabled = false,
  className = "",
  "aria-label": ariaLabel = "Comment type selector.",
}) => (
  <Select
    id={id}
    label={label}
    name={name}
    defaultValue={defaultValue}
    options={COMMENT_TYPE_OPTIONS}
    required={required}
    disabled={disabled}
    className={className}
    aria-label={ariaLabel}
  />
);
