import { Bell, Settings2, UserRound } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeBtn } from "@/components/buttons/Buttons";
import { LogoutBtn } from "@/components/buttons/LogoutBtn";
import { Navbar } from "@/components/navbar/Navbar";

const SETTINGS_LINKS = [
  {
    to: "/home/settings/profile",
    label: "Profile",
    Icon: UserRound,
  },
  {
    to: "/home/settings/preferences",
    label: "Preferences",
    Icon: Bell,
  },
];

const brand = (
  <Link
    to="/home/settings"
    className="inline-flex items-center gap-2 text-text-primary transition-colors hover:text-accent"
  >
    <Settings2 size={20} aria-hidden="true" className="shrink-0 text-accent" />
    <span className="text-sm font-semibold tracking-tight">Settings</span>
  </Link>
);

export const HomeSettingsNavbar = () => (
  <Navbar
    aria-label="Settings navigation"
    position="sticky"
    brand={brand}
    links={SETTINGS_LINKS}
    actions={
      <>
        <ThemeBtn />
        <LogoutBtn />
      </>
    }
    className="shrink-0 shadow-sm"
  />
);

export default HomeSettingsNavbar;
