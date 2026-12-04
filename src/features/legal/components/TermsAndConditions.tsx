import { LegalDocumentPage } from "@/features/legal/components/LegalDocumentPage";
import { getLegalDocument } from "@/features/legal/services/LegalDocuments";

const TermsAndConditions = () => (
  <LegalDocumentPage legalDocument={getLegalDocument("terms")} />
);

export default TermsAndConditions;
