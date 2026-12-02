import { Check, ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePopoverPosition } from "@/hooks/usePopoverPosition";
import type { DropdownOption } from "@/types/SharedTypes";
import type { DropdownProps, DropdownSize } from "./DropdownTypes";
import "./Dropdown.css";

const sizeTriggerClasses: Record<DropdownSize, string> = {
  sm: "h-10 px-3 text-sm",
  md: "h-11 px-4 text-sm",
};

const sizeItemClasses: Record<DropdownSize, string> = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-3 py-2 text-sm",
};

function firstEnabledIndex(options: DropdownOption[]): number {
  return options.findIndex((option) => !option.disabled);
}

function lastEnabledIndex(options: DropdownOption[]): number {
  for (let index = options.length - 1; index >= 0; index -= 1) {
    if (!options[index]?.disabled) {
      return index;
    }
  }
  return -1;
}

function nextEnabledIndex(
  options: DropdownOption[],
  from: number,
  direction: 1 | -1,
): number {
  let index = from;
  for (let step = 0; step < options.length; step += 1) {
    index = (index + direction + options.length) % options.length;
    if (!options[index]?.disabled) {
      return index;
    }
  }
  return from;
}

export const Dropdown = ({
  options,
  value,
  defaultValue,
  onSelect,
  label,
  Icon,
  trigger,
  placeholder = "Select an option",
  disabled = false,
  size = "md",
  placement = "bottom-start",
  "aria-label": ariaLabel,
  className = "",
}: DropdownProps) => {
  if (options.length === 0) {
    throw new Error("Dropdown requires at least one option");
  }

  const triggerId = useId();
  const menuId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const [isOpen, setIsOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(defaultValue);
  const [activeIndex, setActiveIndex] = useState(() =>
    firstEnabledIndex(options),
  );
  const [anchor, setAnchor] = useState<HTMLButtonElement | null>(null);
  const [panel, setPanel] = useState<HTMLDivElement | null>(null);

  const coordinates = usePopoverPosition(
    isOpen ? anchor : null,
    panel,
    placement === "bottom-end" ? "end" : "start",
  );

  const selectedValue = value ?? internalValue;
  const selectedOption = options.find(
    (option) => option.value === selectedValue,
  );
  const triggerText = selectedOption?.label ?? label ?? placeholder;

  const openMenu = (index: number) => {
    setActiveIndex(index);
    setIsOpen(true);
  };

  const closeMenu = (refocusTrigger: boolean) => {
    setIsOpen(false);
    if (refocusTrigger) {
      anchor?.focus();
    }
  };

  const selectOption = (option: DropdownOption) => {
    if (option.disabled) {
      return;
    }
    if (value === undefined) {
      setInternalValue(option.value);
    }
    onSelect?.(option.value);
    closeMenu(true);
  };

  const isPositioned = panel !== null && coordinates !== null;

  useEffect(() => {
    if (isOpen && isPositioned) {
      itemRefs.current[activeIndex]?.focus();
    }
  }, [isOpen, isPositioned, activeIndex]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        wrapperRef.current?.contains(target) ||
        panel?.contains(target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen, panel]);

  const handleTriggerKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
  ) => {
    if (isOpen || disabled) {
      return;
    }
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openMenu(firstEnabledIndex(options));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openMenu(lastEnabledIndex(options));
    }
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeMenu(true);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => nextEnabledIndex(options, current, 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => nextEnabledIndex(options, current, -1));
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(firstEnabledIndex(options));
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(lastEnabledIndex(options));
    } else if (event.key === "Tab") {
      setIsOpen(false);
    }
  };

  return (
    <div ref={wrapperRef} className={`relative inline-block ${className}`}>
      <button
        ref={setAnchor}
        type="button"
        id={triggerId}
        aria-label={ariaLabel}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={menuId}
        disabled={disabled}
        onClick={() =>
          isOpen
            ? closeMenu(false)
            : openMenu(
                selectedOption
                  ? options.indexOf(selectedOption)
                  : firstEnabledIndex(options),
              )
        }
        onKeyDown={handleTriggerKeyDown}
        className={`inline-flex w-full items-center justify-between gap-2 rounded-lg border border-border bg-surface-raised font-medium text-text-primary transition-colors duration-150 hover:border-border-emphasis hover:bg-surface-over focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 ${sizeTriggerClasses[size]}`}
      >
        {trigger ?? (
          <span className="inline-flex min-w-0 items-center gap-2">
            {Icon && <Icon size={16} aria-hidden="true" className="shrink-0" />}
            <span className="truncate">{triggerText}</span>
          </span>
        )}
        <ChevronDown
          size={16}
          aria-hidden="true"
          className={`shrink-0 text-text-secondary transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={setPanel}
            id={menuId}
            role="menu"
            aria-labelledby={triggerId}
            onKeyDown={handleMenuKeyDown}
            style={{
              position: "fixed",
              top: coordinates?.top ?? 0,
              left: coordinates?.left ?? 0,
              visibility: isPositioned ? "visible" : "hidden",
            }}
            className="dropdown-panel z-50 min-w-56 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-surface-raised p-1.5 shadow-xl animate-fade-in-scale"
          >
            {options.map((option, index) => {
              const isSelected = option.value === selectedValue;
              const OptionIcon = option.Icon;
              return (
                <button
                  key={option.value}
                  ref={(element) => {
                    itemRefs.current[index] = element;
                  }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  disabled={option.disabled}
                  tabIndex={-1}
                  onClick={() => selectOption(option)}
                  style={{ animationDelay: `${Math.min(index * 25, 200)}ms` }}
                  className={`dropdown-item group flex w-full items-start gap-2.5 rounded-xl text-left transition-all duration-150 hover:translate-x-0.5 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-x-0 ${sizeItemClasses[size]} ${
                    isSelected
                      ? "bg-surface-over text-text-primary"
                      : "text-text-primary hover:bg-surface-over"
                  }`}
                >
                  {OptionIcon && (
                    <OptionIcon
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-text-secondary transition-colors duration-150 group-hover:text-accent"
                    />
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-medium">
                      {option.label}
                    </span>
                    {option.description && (
                      <span className="block truncate text-xs text-text-secondary">
                        {option.description}
                      </span>
                    )}
                  </span>
                  {isSelected && (
                    <Check
                      size={16}
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-accent animate-fade-in-scale"
                    />
                  )}
                </button>
              );
            })}
          </div>,
          document.body,
      )}
    </div>
  );
};
