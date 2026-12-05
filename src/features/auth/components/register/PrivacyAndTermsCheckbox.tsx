import { Link } from "react-router-dom";
import { CheckboxInput } from "@/components/input/CheckboxInput";
import { LEGAL_PATHS } from "@/features/legal/services/LegalDocuments";

export type PrivacyAndTermsCheckboxProps = {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  disabled?: boolean;
  error?: string;
  name?: string;
};

const linkClassName =
  "font-medium text-accent transition-colors hover:text-accent-emphasis hover:underline";

export const PrivacyAndTermsCheckbox = ({
  checked,
  onCheckedChange,
  disabled = false,
  error,
  name = "privacyAndTerms",
}: PrivacyAndTermsCheckboxProps) => (
  <CheckboxInput
    name={name}
    checked={checked}
    disabled={disabled}
    error={error}
    required
    onChange={(event) => onCheckedChange(event.currentTarget.checked)}
    label={
      <>
        I accept that I&apos;ve read the application&apos;s{" "}
        <Link to={LEGAL_PATHS.terms} className={linkClassName}>
          terms of use
        </Link>{" "}
        and{" "}
        <Link to={LEGAL_PATHS.privacy} className={linkClassName}>
          privacy policy
        </Link>
        .
      </>
    }
  />
);
