import { useContext } from "react";
import { ModalContext } from "./ModalContext";
import type { ModalContextValue } from "./ModalContext";

export const useModalContext = (): ModalContextValue => {
  const context = useContext(ModalContext);

  if (!context) {
    throw new Error("useModalContext must be used within a ModalProvider");
  }

  return context;
};

/**
 * Non-throwing variant for components that only use the modal as a fallback
 * (for example, the inline reply composer rendered outside the modal host).
 */
export const useOptionalModalContext = () => useContext(ModalContext);
