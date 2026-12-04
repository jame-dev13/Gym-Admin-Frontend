export type {
  LegalBlock,
  LegalCalloutTone,
  LegalDocument,
  LegalDocumentId,
  LegalSection,
} from "@/features/legal/types";
export {
  getLegalDocument,
  LEGAL_CONTACT_EMAIL,
  LEGAL_DOCUMENTS,
  LEGAL_LAST_UPDATED,
  LEGAL_PATHS,
  LEGAL_VERSION,
} from "@/features/legal/services/LegalDocuments";
export { LegalBlocks } from "@/features/legal/components/LegalBlocks";
export { LegalDocumentPage } from "@/features/legal/components/LegalDocumentPage";
export { LegalNavbar } from "@/features/legal/components/LegalNavbar";
export { getLegalRouter } from "@/features/legal/services/LegalRouter";
