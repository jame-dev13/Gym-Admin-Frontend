import {
  memo,
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import { NavLink } from "react-router-dom";
import { BurgerBtn } from "@/components/buttons/Buttons";
import type { NavbarProps } from "./NavbarTypes";
import type { NavbarLink, NavbarPosition } from "@/types/SharedTypes";
import { NavbarControlToggler } from "@/components/navbar/NavbarControlToggler";

const positionClasses: Record<NavbarPosition, string> = {
  static: "static",
  sticky: "sticky top-0 z-40",
  fixed: "fixed inset-x-0 top-0 z-40",
};

const desktopLinkBase =
  "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-surface-over hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none";

const mobileLinkBase =
  "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-text-secondary transition-colors duration-200 hover:bg-surface-over hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none";

const activeLinkClasses = "bg-surface-over text-accent";

const getLinkKey = (link: NavbarLink) => link.to ?? link.href;

const LinkIcon = memo(function LinkIcon({ link }: { link: NavbarLink }) {
  if (!link.Icon) {
    return null;
  }

  return <link.Icon size={18} aria-hidden="true" className="shrink-0" />;
});

const DesktopLink = memo(function DesktopLink({
  link,
  activeHref,
}: {
  link: NavbarLink;
  activeHref?: string;
}) {
  if (link.href !== undefined) {
    const isActive = link.href === activeHref;

    return (
      <a
        href={link.href}
        aria-current={isActive ? "location" : undefined}
        className={`${desktopLinkBase} ${isActive ? activeLinkClasses : "text-text-secondary"}`}
      >
        <LinkIcon link={link} />
        {link.label}
      </a>
    );
  }

  return (
    <NavLink
      to={link.to}
      className={({ isActive }) =>
        `${desktopLinkBase} ${isActive ? activeLinkClasses : "text-text-secondary"}`
      }
    >
      <LinkIcon link={link} />
      {link.label}
    </NavLink>
  );
});

const MobileLink = memo(function MobileLink({
  link,
  activeHref,
  onNavigate,
}: {
  link: NavbarLink;
  activeHref?: string;
  onNavigate: () => void;
}) {
  if (link.href !== undefined) {
    const isActive = link.href === activeHref;

    return (
      <a
        href={link.href}
        onClick={onNavigate}
        aria-current={isActive ? "location" : undefined}
        className={`${mobileLinkBase} ${isActive ? activeLinkClasses : ""}`}
      >
        <LinkIcon link={link} />
        <span>{link.label}</span>
      </a>
    );
  }

  return (
    <NavLink
      to={link.to}
      onClick={onNavigate}
      className={({ isActive }) =>
        `${mobileLinkBase} ${isActive ? activeLinkClasses : ""}`
      }
    >
      <LinkIcon link={link} />
      <span>{link.label}</span>
    </NavLink>
  );
});

export const Navbar = memo(function Navbar({
  links,
  brand,
  controls,
  actions,
  position = "sticky",
  activeHref,
  defaultOpen = false,
  open,
  onOpenChange,
  "aria-label": ariaLabel = "Main navigation",
  className = "",
}: NavbarProps) {
  if (links.length === 0 && !actions) {
    throw new Error("Navbar requires at least one link");
  }

  const menuId = useId();
  const burgerRef = useRef<HTMLButtonElement>(null);
  const [internalOpen, setInternalOpen] = useState(defaultOpen);
  const isControlled = open !== undefined;
  const menuOpen = isControlled ? open : internalOpen;

  const setMenuOpen = useCallback(
    (next: boolean, refocusBurger = false) => {
      if (!isControlled) {
        setInternalOpen(next);
      }
      onOpenChange?.(next);
      if (refocusBurger) {
        burgerRef.current?.focus();
      }
    },
    [isControlled, onOpenChange],
  );

  const handleBurgerToggle = useCallback(() => {
    setMenuOpen(!menuOpen);
  }, [menuOpen, setMenuOpen]);

  const handleMobileNavigate = useCallback(() => {
    setMenuOpen(false);
  }, [setMenuOpen]);

  const desktopLinks = useMemo(
    () =>
      links.map((link) => (
        <DesktopLink
          key={getLinkKey(link)}
          link={link}
          activeHref={activeHref}
        />
      )),
    [links, activeHref],
  );

  const mobileLinks = useMemo(
    () =>
      links.map((link) => (
        <MobileLink
          key={getLinkKey(link)}
          link={link}
          activeHref={activeHref}
          onNavigate={handleMobileNavigate}
        />
      )),
    [links, activeHref, handleMobileNavigate],
  );

  useEffect(() => {
    if (!menuOpen) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false, true);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, setMenuOpen]);

  return (
    <header
      className={`border-b border-border bg-surface text-text-primary ${positionClasses[position]} ${className}`}
    >
      <nav
        aria-label={ariaLabel}
        className="flex items-center justify-between gap-3 px-4 py-3 tab:gap-4 tab:px-6"
      >
        {controls && controls.enabled && (
          <NavbarControlToggler onToggle={controls.onOpenControls} />
        )}
        {brand && (
          <div className="flex min-w-0 flex-1 items-center gap-2">{brand}</div>
        )}
        <div className="hidden items-center gap-1 tab:flex">
          {desktopLinks}
          {actions}
        </div>
        <BurgerBtn
          open={menuOpen}
          controlsId={menuId}
          onToggle={handleBurgerToggle}
          buttonRef={burgerRef}
        />
      </nav>
      {menuOpen && (
        <div
          id={menuId}
          className="border-t border-border px-4 py-3 tab:hidden animate-fade-in-scale"
        >
          <div className="flex flex-col gap-1">
            {mobileLinks}
            {actions && (
              <div className="mt-2 flex flex-col gap-2 border-t border-border pt-3">
                {actions}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
});
