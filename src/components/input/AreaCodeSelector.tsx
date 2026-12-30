import { ChevronDown } from "lucide-react";
import { useId, type FC } from "react";
import { AREA_CODES } from "./areaCodes";
import type { AreaCode, AreaCodeSelectorProps } from "./InputTypes";

export const AreaCodeSelector: FC<AreaCodeSelectorProps> = ({
  value,
  defaultValue = "+52",
  onChange,
  id,
  name,
  label = "Area code",
  disabled = false,
  required = false,
  error,
  className = "",
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
}) => {
  const autoId = useId();
  const selectId = id ?? autoId;
  const errorId = `${selectId}-error`;
  const describedBy = [ariaDescribedBy, error ? errorId : null]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={`flex w-full flex-col gap-1 font-serif ${className}`}>
      <label htmlFor={selectId} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <select
          id={selectId}
          name={name}
          value={value ?? defaultValue}
          onChange={(event) =>
            onChange?.(event.currentTarget.value as AreaCode)
          }
          disabled={disabled}
          required={required}
          aria-label={ariaLabel ?? label}
          aria-describedby={describedBy}
          aria-invalid={Boolean(error)}
          className={`block w-full cursor-pointer appearance-none border-0 border-b-2 bg-transparent py-2.5 pl-0 pr-5 text-left tracking-wide text-text-primary focus:outline-none focus:ring-0 disabled:cursor-not-allowed disabled:opacity-50 ${
            error
              ? "border-danger focus:border-danger"
              : "border-border focus:border-accent"
          }`}
        >
          {AREA_CODES.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          size={14}
          className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-text-secondary"
        />
      </div>
      {error && (
        <p id={errorId} aria-live="polite" className="text-sm text-danger">
          {error}
        </p>
      )}
    </div>
  );
};
