import { ModalHost } from "@/components/modal/ModalHost";
import { PopoverHost } from "@/components/popover";
import { PageSkeleton } from "@/components/skeleton";
import { DrawerHost } from "@/components/drawer/DrawerHost";
import { DrawerProvider } from "@/context/DrawerProvider";
import { ModalProvider } from "@/context/ModalProvider";
import { PopoverProvider } from "@/context/PopoverProvider";
import { HomeFooter } from "@/features/home/components/HomeFooter";
import { HomeNavbar } from "@/features/home/components/HomeNavbar";
import { HomeSidebar } from "@/features/home/components/HomeSidebar";
import { useWidthDetector } from "@/hooks/useWidthDetector";
import { Suspense } from "react";
import { Outlet } from "react-router-dom";

export const HomeLayout = () => {
  const { isLarge } = useWidthDetector();

  return (
    <ModalProvider>
      <PopoverProvider>
        <DrawerProvider>
          <div className="flex h-dvh flex-col overflow-hidden bg-surface text-text-primary">
            {!isLarge && <HomeNavbar />}
            <div className="flex min-h-0 flex-1 flex-col tab:flex-row">
              {isLarge && <HomeSidebar />}
              <div className="flex min-h-0 min-w-0 flex-1 flex-col">
                <main className="min-h-0 flex-1 overflow-y-auto px-4 py-6 tab:px-8">
                  <Suspense
                    fallback={
                      <PageSkeleton
                        showNavbar={false}
                        showSidebar={false}
                        showFooter={false}
                      />
                    }
                  >
                    <Outlet />
                  </Suspense>
                </main>
                <HomeFooter />
              </div>
            </div>
          </div>
          <DrawerHost />
          <PopoverHost />
          <ModalHost />
        </DrawerProvider>
      </PopoverProvider>
    </ModalProvider>
  );
};
