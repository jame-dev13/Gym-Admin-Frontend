import { useCallback, useMemo } from "react";
import { Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeBtn } from "@/components/buttons/Buttons";
import { LogoutBtn } from "@/components/buttons/LogoutBtn";
import { Navbar } from "@/components/navbar/Navbar";
import { useDrawerContext } from "@/context/useDrawerContext";
import { HomeSidebar } from "@/features/home/components/HomeSidebar";
import { useWidthDetector } from "@/hooks/useWidthDetector";
import type { NavbarLink } from "@/types/SharedTypes";

const HOME_LINKS: NavbarLink[] = [];

const brand = (
  <Link
    to="/home"
    className="inline-flex min-w-0 items-center gap-2 text-text-primary transition-colors hover:text-accent"
  >
    <Dumbbell size={22} aria-hidden="true" className="shrink-0 text-accent" />
    <span className="truncate text-lg font-bold tracking-tight">
      Gym Admin · Home
    </span>
  </Link>
);

const actions = (
  <>
    <ThemeBtn />
    <LogoutBtn />
  </>
);

const renderDrawerSidebar = () => <HomeSidebar variant="drawer" />;

export const HomeNavbar = () => {
  const { openDrawer } = useDrawerContext();
  const { isLarge } = useWidthDetector();

  const handleOpenControls = useCallback(() => {
    openDrawer({
      data: undefined,
      title: "Home panel controls.",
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
      aria-label="Home"
      position="static"
      controls={controls}
      brand={brand}
      links={HOME_LINKS}
      actions={actions}
    />
  );
};
