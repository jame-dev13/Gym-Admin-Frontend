import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { SiteFooter } from "@/components/footer/SiteFooter";
import { LegalNavbar } from "@/features/legal/components/LegalNavbar";

export const LegalLayout = () => {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = window.document.getElementById(hash.slice(1));

      if (target) {
        target.scrollIntoView?.({ block: "start" });
        return;
      }
    }

    window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (
    <div className="flex min-h-screen flex-col bg-surface text-text-primary">
      <a
        href="#legal-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:font-semibold focus:text-surface"
      >
        Skip to legal content
      </a>
      <LegalNavbar />
      <main id="legal-content" className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
};

export default LegalLayout;
