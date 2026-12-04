import { LegalDocumentPage } from "@/features/legal/components/LegalDocumentPage";
import { getLegalDocument } from "@/features/legal/services/LegalDocuments";

const CookieNotice = () => (
  <LegalDocumentPage legalDocument={getLegalDocument("cookies")} />
);

export default CookieNotice;
