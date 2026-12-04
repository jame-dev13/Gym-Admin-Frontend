import { lazy } from "react";

export const getLegalRouter = () => LegalRouter;

const LegalRouter = {
  LegalLayout: lazy(() => import("@/features/legal/layouts/LegalLayout")),
  LegalIndex: lazy(() => import("@/features/legal/components/LegalIndex")),
  TermsAndConditions: lazy(
    () => import("@/features/legal/components/TermsAndConditions"),
  ),
  PrivacyPolicy: lazy(
    () => import("@/features/legal/components/PrivacyPolicy"),
  ),
  CookieNotice: lazy(() => import("@/features/legal/components/CookieNotice")),
};
