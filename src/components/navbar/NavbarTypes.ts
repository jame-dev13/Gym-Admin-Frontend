import type { ReactNode } from "react";
import type { NavbarLink, NavbarPosition } from "@/types/SharedTypes";

export interface NavbarProps {
  controls?: {
    enabled: boolean;
    onOpenControls: () => void;
  };
  links: NavbarLink[];
  brand?: ReactNode;
  actions?: ReactNode;
  position?: NavbarPosition;
  activeHref?: string;
  defaultOpen?: boolean;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  "aria-label"?: string;
  className?: string;
}