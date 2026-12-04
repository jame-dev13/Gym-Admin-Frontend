import { Dumbbell } from "lucide-react";
import { Link } from "react-router-dom";
import { ThemeBtn } from "@/components/buttons/Buttons";
import { Navbar } from "@/components/navbar/Navbar";
import type { NavbarLink } from "@/types/Types";

const links: NavbarLink[] = [
  { to: "/", label: "Home" },
  { to: "/legal", label: "Legal center" },
  { to: "/legal/terms", label: "Terms" },
  { to: "/legal/privacy", label: "Privacy" },
  { to: "/legal/cookies", label: "Cookies" },
];

export const LegalNavbar = () => (
  <Navbar
    aria-label="Legal navigation"
    position="sticky"
    brand={
      <Link
        to="/legal"
        className="inline-flex items-center gap-2 text-text-primary transition-colors hover:text-accent"
      >
        <Dumbbell size={22} aria-hidden="true" className="text-accent" />
        <span className="text-lg font-bold tracking-tight">
          Gym Admin · Legal
        </span>
      </Link>
    }
    links={links}
    actions={
      <>
        <ThemeBtn />
        <Link
          to="/auth/register"
          className="inline-flex items-center justify-center rounded-full bg-accent px-4 py-2 text-sm font-semibold text-surface transition-colors hover:bg-accent-emphasis"
        >
          Join now
        </Link>
      </>
    }
  />
);
