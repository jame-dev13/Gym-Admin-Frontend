import { LegalDocumentPage } from "@/features/legal/components/LegalDocumentPage";
import { getLegalDocument } from "@/features/legal/services/LegalDocuments";

const PrivacyPolicy = () => (
  <LegalDocumentPage legalDocument={getLegalDocument("privacy")} />
);

export default PrivacyPolicy;
