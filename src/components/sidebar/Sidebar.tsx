import { memo, useCallback, useId, useMemo, useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronsDown,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUp,
} from "lucide-react";
import type { SidebarProps } from "./SidebarTypes";
import type { NavbarLink } from "@/types/SharedTypes";

const noop = () => {};

const linkBase =
  "flex w-auto shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-surface-over hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent tab:w-full motion-reduce:transition-none";

const drawerLinkBase =
  "flex w-full shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-text-secondary transition-colors duration-200 hover:bg-surface-over hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none";

const inlineActiveClasses =
  "bg-surface-over text-accent tab:shadow-[inset_2px_0_0_0_var(--color-accent)]";

const drawerActiveClasses =
  "bg-surface-over text-accent shadow-[inset_2px_0_0_0_var(--color-accent)]";

const getLinkKey = (link: NavbarLink) => link.to ?? link.href;

const SidebarLink = memo(function SidebarLink({
  link,
  isCollapsed,
  isDrawer,
  onNavigate,
}: {
  link: NavbarLink;
  isCollapsed: boolean;
  isDrawer: boolean;
  onNavigate: () => void;
}) {
  const title = isCollapsed ? link.label : undefined;
  const classes = isDrawer ? drawerLinkBase : linkBase;
  const collapsedRail = isCollapsed ? "tab:justify-center tab:px-0" : "";
  const activeClasses = isDrawer ? drawerActiveClasses : inlineActiveClasses;
  const content = (
    <>
      {link.Icon && (
        <link.Icon size={20} aria-hidden="true" className="shrink-0" />
      )}
      {!isCollapsed && (
        <span className="whitespace-nowrap tab:truncate">{link.label}</span>
      )}
    </>
  );

  if (link.href !== undefined) {
    return (
      <a
        href={link.href}
        title={title}
        onClick={onNavigate}
        className={`${classes} text-text-secondary ${collapsedRail}`}
      >
        {content}
      </a>
    );
  }

  return (
    <NavLink
      to={link.to}
      title={title}
      onClick={onNavigate}
      className={({ isActive }) =>
        `${classes} ${collapsedRail} ${isActive ? activeClasses : "text-text-secondary"}`
      }
    >
      {content}
    </NavLink>
  );
});

export const Sidebar = memo(function Sidebar({
  sections,
  brand,
  collapsedBrand,
  footer,
  variant = "inline",
  defaultCollapsed = false,
  collapsed,
  onCollapsedChange,
  onNavigate = noop,
  "aria-label": ariaLabel = "Sidebar",
  className = "",
}: SidebarProps) {
  if (sections.length === 0) {
    throw new Error("Sidebar requires at least one section");
  }

  const navId = useId();
  const isDrawer = variant === "drawer";
  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isControlled = collapsed !== undefined;
  const isCollapsed =
    !isDrawer && (isControlled ? collapsed : internalCollapsed);

  const toggleCollapsed = useCallback(() => {
    const next = !isCollapsed;
    if (!isControlled) {
      setInternalCollapsed(next);
    }
    onCollapsedChange?.(next);
  }, [isCollapsed, isControlled, onCollapsedChange]);

  const renderedSections = useMemo(
    () =>
      sections.map((section, index) => (
        <div
          key={section.label ?? `section-${index}`}
          className={
            isDrawer
              ? "flex flex-col items-stretch gap-1"
              : "flex flex-row items-center gap-1.5 tab:flex-col tab:items-stretch"
          }
        >
          {section.label && !isCollapsed && (
            <p
              className={
                isDrawer
                  ? "px-3 py-1 text-xs font-semibold uppercase tracking-wider text-text-tertiary"
                  : "hidden px-3 text-xs font-semibold uppercase tracking-wider text-text-tertiary tab:sticky tab:top-0 tab:block tab:truncate tab:bg-surface-raised tab:py-1"
              }
            >
              {section.label}
            </p>
          )}
          {section.links.map((link) => (
            <SidebarLink
              key={getLinkKey(link)}
              link={link}
              isCollapsed={isCollapsed}
              isDrawer={isDrawer}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )),
    [sections, isCollapsed, isDrawer, onNavigate],
  );

  const toggleLabel = isCollapsed ? "Expand sidebar" : "Collapse sidebar";

  return (
    <aside
      className={
        isDrawer
          ? `flex h-full w-full flex-col bg-surface-raised text-text-primary ${className}`
          : `sticky top-0 z-40 flex w-full shrink-0 flex-col border-b border-border bg-surface-raised text-text-primary tab:h-full tab:min-h-0 tab:overflow-hidden tab:border-b-0 tab:border-r tab:transition-[width] tab:duration-200 ${
              isCollapsed ? "tab:w-20" : "tab:w-64"
            } ${className}`
      }
    >
      {!isDrawer && (
        <div
          className={`flex w-full shrink-0 flex-row items-center justify-between gap-2 px-4 py-3 tab:w-auto tab:justify-start tab:border-b tab:border-border tab:py-4 ${
            isCollapsed ? "tab:justify-center" : ""
          }`}
        >
          {isCollapsed ? (collapsedBrand ?? brand) : brand}
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-expanded={!isCollapsed}
            aria-controls={navId}
            aria-label={toggleLabel}
            className={`${linkBase} shrink-0 text-text-secondary tab:hidden`}
          >
            {isCollapsed ? (
              <ChevronsUp size={20} aria-hidden="true" className="shrink-0" />
            ) : (
              <ChevronsDown size={20} aria-hidden="true" className="shrink-0" />
            )}
          </button>
        </div>
      )}

      <nav
        id={navId}
        aria-label={ariaLabel}
        className={
          isDrawer
            ? "flex min-h-0 flex-1 flex-col gap-5 overflow-x-hidden overflow-y-auto overscroll-contain px-3 py-4"
            : `min-w-0 flex-1 flex-row items-center gap-2.5 overflow-x-auto px-3 py-2 scrollbar-none [&::-webkit-scrollbar]:hidden max-md:justify-start tab:min-h-0 tab:flex-col tab:items-stretch tab:gap-5 tab:overflow-x-hidden tab:overflow-y-auto tab:overscroll-contain tab:py-4 ${
                isCollapsed ? "hidden tab:flex" : "flex"
              }`
        }
      >
        {renderedSections}
      </nav>

      {isDrawer ? (
        footer && (
          <div className="shrink-0 border-t border-border px-3 py-4">
            <div className="flex flex-col gap-2">{footer}</div>
          </div>
        )
      ) : (
        <div
          className={`${footer ? "flex" : "hidden tab:flex"} shrink-0 items-center justify-between gap-2 px-3 py-2 tab:flex-col tab:items-stretch tab:gap-2 tab:py-4`}
        >
          {footer && (
            <div className={`min-w-0 ${isCollapsed ? "tab:hidden" : "px-1"}`}>
              {footer}
            </div>
          )}
          <button
            type="button"
            onClick={toggleCollapsed}
            aria-expanded={!isCollapsed}
            aria-controls={navId}
            aria-label={toggleLabel}
            className={`${linkBase} hidden text-text-secondary tab:inline-flex ${isCollapsed ? "tab:justify-center tab:px-0" : ""}`}
          >
            {isCollapsed ? (
              <ChevronsRight size={20} aria-hidden="true" className="shrink-0" />
            ) : (
              <>
                <ChevronsLeft
                  size={20}
                  aria-hidden="true"
                  className="shrink-0"
                />
                <span className="whitespace-nowrap">Collapse sidebar</span>
              </>
            )}
          </button>
        </div>
      )}
    </aside>
  );
});
