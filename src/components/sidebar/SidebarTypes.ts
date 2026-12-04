import type { ReactNode } from "react";
import type { SidebarSection } from "@/types/SharedTypes";

export type SidebarVariant = "inline" | "drawer";

export interface SidebarProps {
  sections: SidebarSection[];
  /**
   * `inline` renders the responsive bar/rail used directly inside a layout.
   * `drawer` renders a full-height vertical list meant to live inside a
   * drawer, without the inline header or collapse controls.
   */
  variant?: SidebarVariant;
  brand: ReactNode;
  collapsedBrand?: ReactNode;
  footer?: ReactNode;
  defaultCollapsed?: boolean;
  collapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  onNavigate?: () => void;
  "aria-label"?: string;
  className?: string;
}