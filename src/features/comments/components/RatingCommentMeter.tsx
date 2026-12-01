import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";

const SEGMENT_COUNT = 5;
const STEP = 1 / SEGMENT_COUNT;

type RatingCommentMeterProps = {
  /** Hidden form field that carries the normalized rate (0 to 1). */
  name?: string;
  /** Checkbox field used to omit the rate from the form payload. */
  notRatedName?: string;
  defaultValue?: number;
  defaultNotRated?: boolean;
  disabled?: boolean;
  label?: string;
  onChange?: (value: number | null) => void;
  className?: string;
};

function clamp(value: number, min = 0, max = 1): number {
  return Math.min(max, Math.max(min, value));
}

function normalizeRate(value: number | undefined): number {
  return typeof value === "number" && Number.isFinite(value)
    ? clamp(value)
    : 0;
}

function formatRate(value: number): string {
  return Number((clamp(value) * SEGMENT_COUNT).toFixed(1)).toString();
}

/**
 * Compact five-segment meter for the comment `rate` field. It keeps the rate
 * normalized (0 to 1) to match the backend contract, while the visible meter
 * and the accessible text use the usual 0 to 5 scale.
 */
export const RatingCommentMeter = ({
  name = "rate",
  notRatedName = "notRated",
  defaultValue,
  defaultNotRated = false,
  disabled = false,
  label = "Comment rating",
  onChange,
  className = "",
}: RatingCommentMeterProps) => {
  const meterRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const initialRate = useRef(normalizeRate(defaultValue));
  const initialNotRated = useRef(defaultNotRated);
  const [rate, setRate] = useState(() => normalizeRate(defaultValue));
  const [isNotRated, setIsNotRated] = useState(defaultNotRated);

  const interactive = !disabled && !isNotRated;

  useEffect(() => {
    const form = meterRef.current?.closest("form");

    if (!form) {
      return;
    }

    const handleReset = () => {
      draggingRef.current = false;
      setRate(initialRate.current);
      setIsNotRated(initialNotRated.current);
    };

    form.addEventListener("reset", handleReset);

    return () => form.removeEventListener("reset", handleReset);
  }, []);

  const commitValue = useCallback(
    (nextValue: number) => {
      const stepped = Math.round(clamp(nextValue) / STEP) * STEP;
      const normalized = Number(stepped.toFixed(2));

      setRate(normalized);
      onChange?.(normalized);
    },
    [onChange],
  );

  const valueFromPointer = useCallback(
    (event: PointerEvent<HTMLDivElement>): number => {
      const bounds = event.currentTarget.getBoundingClientRect();

      if (bounds.width === 0) {
        return rate;
      }

      return clamp((event.clientX - bounds.left) / bounds.width);
    },
    [rate],
  );

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || event.button !== 0) {
      return;
    }

    event.currentTarget.setPointerCapture?.(event.pointerId);
    draggingRef.current = true;
    commitValue(valueFromPointer(event));
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!interactive || !draggingRef.current) {
      return;
    }

    commitValue(valueFromPointer(event));
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) {
      return;
    }

    draggingRef.current = false;
    event.currentTarget.releasePointerCapture?.(event.pointerId);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!interactive) {
      return;
    }

    let nextValue: number;

    switch (event.key) {
      case "ArrowRight":
      case "ArrowUp":
        nextValue = rate + STEP;
        break;
      case "ArrowLeft":
      case "ArrowDown":
        nextValue = rate - STEP;
        break;
      case "Home":
        nextValue = 0;
        break;
      case "End":
        nextValue = 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    commitValue(nextValue);
  };

  const handleNotRatedChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextIsNotRated = event.currentTarget.checked;

    setIsNotRated(nextIsNotRated);
    onChange?.(nextIsNotRated ? null : rate);
  };

  const displayValue = isNotRated ? "Not rated" : `${formatRate(rate)}/5`;

  return (
    <div className={`flex w-full min-w-0 flex-col gap-1.5 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-text-secondary">Rating</span>
        <span className="text-xs font-medium tabular-nums text-text-tertiary">
          {displayValue}
        </span>
      </div>

      <div className="flex min-w-0 items-center gap-3">
        <div
          ref={meterRef}
          role="slider"
          aria-label={label}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={1}
          aria-valuenow={Number(rate.toFixed(2))}
          aria-valuetext={`${formatRate(rate)} out of ${SEGMENT_COUNT}`}
          aria-disabled={!interactive || undefined}
          tabIndex={interactive ? 0 : undefined}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onKeyDown={handleKeyDown}
          className={[
            "flex h-2.5 min-w-0 flex-1 items-stretch gap-1 rounded-full outline-none",
            "transition-opacity duration-200",
            interactive ? "cursor-pointer touch-none" : "pointer-events-none opacity-50",
            "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface",
          ].join(" ")}
        >
          {Array.from({ length: SEGMENT_COUNT }, (_, index) => {
            const fill = clamp(rate * SEGMENT_COUNT - index);

            return (
              <span
                key={index}
                className="relative h-full min-w-0 flex-1 overflow-hidden rounded-full bg-border"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 rounded-full bg-accent transition-[width] duration-150 ease-out"
                  style={{ width: `${fill * 100}%` }}
                />
              </span>
            );
          })}
        </div>

        <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 text-xs font-medium text-text-secondary">
          <input
            type="checkbox"
            name={notRatedName}
            checked={isNotRated}
            onChange={handleNotRatedChange}
            disabled={disabled}
            className="size-3.5 cursor-pointer rounded border-border accent-accent disabled:cursor-not-allowed disabled:opacity-50"
          />
          Not rated
        </label>
      </div>

      <input
        type="hidden"
        name={name}
        value={rate}
        disabled={isNotRated}
      />
    </div>
  );
};
