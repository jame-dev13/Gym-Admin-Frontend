import { useCallback, useState, type FC } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronsDown,
  ChevronsLeft,
  ChevronsRight,
  ChevronsUp,
} from "lucide-react";
import type { SidebarProps } from "./SidebarTypes";
import type { NavbarLink } from "@/types/SharedTypes";
import { useWidthDetector } from "@/hooks/useWidthDetector";
import { SidebarDropdownBody } from "@/components/sidebar/SidebarDropdownBody";

const linkBase =
  "flex w-auto shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-surface-over hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent tab:w-full";

export const Sidebar: FC<SidebarProps> = ({
  sections,
  brand,
  collapsedBrand,
  footer,
  defaultCollapsed = false,
  collapsed,
  onCollapsedChange,
  onNavigate = () => {},
  "aria-label": ariaLabel = "Sidebar",
  className = "",
}) => {
  if (sections.length === 0) {
    throw new Error("Sidebar requires at least one section");
  }

  const { isSmall } = useWidthDetector();

  const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
  const isControlled = !!collapsed;
  const isCollapsed = isControlled ? collapsed : internalCollapsed;

  const toggleCollapsed = useCallback(() => {
    const next = !isCollapsed;
    if (!isControlled) {
      setInternalCollapsed(next);
    }
    onCollapsedChange?.(next);
  }, [isCollapsed, isControlled, onCollapsedChange]);

  const toggleLabel = isCollapsed ? "Expand sidebar" : "Collapse sidebar";

  return (
    <aside
      className={`sticky top-0 z-40 flex w-full shrink-0 flex-col border-b border-border bg-surface-raised text-text-primary tab:h-full tab:min-h-0 tab:overflow-hidden tab:border-b-0 tab:border-r tab:transition-[width] tab:duration-200 ${
        isCollapsed ? "tab:w-20" : "tab:w-64"
      } ${className}`}
    >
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

      <nav
        aria-label={ariaLabel}
        className={`min-w-0 flex-1 flex-row items-center gap-2.5 overflow-x-auto px-3 py-2 scrollbar-none [&::-webkit-scrollbar]:hidden tab:min-h-0 tab:flex-col tab:items-stretch tab:gap-5 tab:overflow-x-hidden tab:overflow-y-auto tab:overscroll-contain tab:py-4 ${
          isCollapsed ? "hidden tab:flex" : "flex"
        }`}
      >
        {sections.map((section, index) => (
          <div
            key={section.label ?? `section-${index}`}
            className="flex flex-row items-center gap-1.5 tab:flex-col tab:items-stretch"
          >
            {isSmall ? (
              <SidebarDropdownBody sections={[section]} />
            ) : (
              <>
                {section.label && !isCollapsed && (
                  <p className="hidden px-3 text-xs font-semibold uppercase tracking-wider text-text-tertiary tab:sticky tab:top-0 tab:block tab:truncate tab:bg-surface-raised tab:py-1">
                    {section.label}
                  </p>
                )}
                {section.links.map((link) => (
                  <LinkWrapper
                    link={link}
                    isCollapsed={isCollapsed}
                    onNavigate={onNavigate}
                  />
                ))}
              </>
            )}
          </div>
        ))}
      </nav>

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
          aria-label={toggleLabel}
          className={`${linkBase} hidden text-text-secondary tab:inline-flex ${isCollapsed ? "tab:justify-center tab:px-0" : ""}`}
        >
          {isCollapsed ? (
            <ChevronsRight size={20} aria-hidden="true" className="shrink-0" />
          ) : (
            <>
              <ChevronsLeft size={20} aria-hidden="true" className="shrink-0" />
              <span className="whitespace-nowrap">Collapse sidebar</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};

const linkContent = ({ Icon, label }: NavbarLink, isCollapsed: boolean) => (
  <>
    {Icon && <Icon size={20} aria-hidden="true" className="shrink-0" />}
    {!isCollapsed && (
      <span className="whitespace-nowrap tab:truncate">{label}</span>
    )}
  </>
);

const LinkWrapper: FC<{
  link: NavbarLink;
  isCollapsed: boolean;
  onNavigate: () => void;
}> = ({ link, isCollapsed, onNavigate }) => {
  const key = link.to ?? link.href;
  const title = isCollapsed ? link.label : undefined;
  const collapsedRail = isCollapsed ? "tab:justify-center tab:px-0" : "";
  const Content = linkContent(link, isCollapsed);
  return link.href !== undefined ? (
    <a
      key={key}
      href={link.href}
      title={title}
      onClick={onNavigate}
      className={`${linkBase} text-text-secondary ${collapsedRail}`}
    >
      {Content}
    </a>
  ) : (
    <NavLink
      key={key}
      to={link.to}
      title={title}
      onClick={onNavigate}
      className={({ isActive }) =>
        `${linkBase} ${collapsedRail} ${isActive ? "bg-surface-over text-accent" : "text-text-secondary"}`
      }
    >
      {Content}
    </NavLink>
  );
};
