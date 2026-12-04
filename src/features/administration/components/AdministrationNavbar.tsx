import { useCallback, useMemo } from "react";
import { Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeBtn } from "@/components/buttons/Buttons";
import { LogoutBtn } from "@/components/buttons/LogoutBtn";
import { Navbar } from "@/components/navbar/Navbar";
import { useDrawerContext } from "@/context/useDrawerContext";
import { AdministrationSidebar } from "@/features/administration/components/AdministrationSidebar";
import { useWidthDetector } from "@/hooks/useWidthDetector";
import type { NavbarLink } from "@/types/SharedTypes";

const ADMINISTRATION_LINKS: NavbarLink[] = [];

const brand = (
  <Link
    to="/administration"
    className="inline-flex min-w-0 items-center gap-2 text-text-primary transition-colors hover:text-accent"
  >
    <Dumbbell size={22} aria-hidden="true" className="shrink-0 text-accent" />
    <span className="truncate text-lg font-bold tracking-tight">
      Gym Admin · Administration
    </span>
  </Link>
);

const actions = (
  <>
    <ThemeBtn />
    <LogoutBtn />
  </>
);

const renderDrawerSidebar = () => <AdministrationSidebar variant="drawer" />;

export const AdministrationNavbar = () => {
  const { openDrawer } = useDrawerContext();
  const { isLarge } = useWidthDetector();

  const handleOpenControls = useCallback(() => {
    openDrawer({
      data: undefined,
      title: "Administration panel controls.",
      position: "left",
      size: "sm",
      render: renderDrawerSidebar,
    });
  }, [openDrawer]);

  const controls = useMemo(
    () => ({ enabled: !isLarge, onOpenControls: handleOpenControls }),
    [isLarge, handleOpenControls],
  );

  return (
    <Navbar
      aria-label="Administration"
      position="static"
      controls={controls}
      brand={brand}
      links={ADMINISTRATION_LINKS}
      actions={actions}
    />
  );
};
