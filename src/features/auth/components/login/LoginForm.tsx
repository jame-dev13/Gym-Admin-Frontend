import { useEffect } from "react";
import { SubmitBtn } from "@/components/buttons/Buttons";
import { LinkTo } from "@/components/links/LinkTo";
import { SocialAuthButtons } from "@/components/social/SocialAuthButtons";
import {
  AuthCard,
  AuthHeader,
  BackToLandingLink,
} from "@/features/auth/components/shared";
import { getLoginFormConfig } from "@/features/auth/services/login";
import { UserRoundArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { AppForm } from "@/components/form/AppForm";
import { Fieldset } from "@/components/form/Fieldset";
import { useHandleLogin } from "@/features/auth/hooks/login";
import { useAuthErrorLinkProvider } from "@/features/auth/hooks/useAuthErrorLinkProvider";
import { LEGAL_PATHS } from "@/features/legal/services/LegalDocuments";

const PAGE_TITLE = "Login | Gym Admin";

const LoginForm = () => {
  const { handleSubmit, isPending, error } = useHandleLogin();

  const linkConfig = useAuthErrorLinkProvider(error ?? undefined);

  useEffect(() => {
    document.title = PAGE_TITLE;
  }, []);

  return (
    <AuthCard aria-labelledby="auth-title">
      <AuthHeader
        title="Welcome back"
        subtitle="Log in to your account to pick up where you left off."
        aside={
          <>
            Don&apos;t have an account?{" "}
            <LinkTo
              label="Create one"
              to="/auth/register"
              className="text-sm"
              aria-label="Go to register"
            />
          </>
        }
      />

      <AppForm className="flex flex-col gap-4" onSubmit={handleSubmit}>
        <Fieldset aria-label="Login form" legend="User Login">
          <section className="flex w-full flex-col shrink gap-3">
            <LoginFormBody />
          </section>
        </Fieldset>
        {linkConfig && (
          <LinkTo
            label={linkConfig.label}
            to={linkConfig.to}
            aria-label={linkConfig.ariaLabel}
            className="font-serif w-fit text-sky-500"
          />
        )}
        <SubmitBtn
          className="w-full"
          Icon={UserRoundArrowLeft}
          aria-label="Login button"
          isPending={isPending}
        >
          Login
        </SubmitBtn>
      </AppForm>

      <p className="text-center text-xs leading-relaxed text-text-tertiary">
        By logging in, you acknowledge that you have read our{" "}
        <Link
          to={LEGAL_PATHS.terms}
          className="font-medium text-accent transition-colors hover:text-accent-emphasis hover:underline"
        >
          Terms of Use
        </Link>{" "}
        and{" "}
        <Link
          to={LEGAL_PATHS.privacy}
          className="font-medium text-accent transition-colors hover:text-accent-emphasis hover:underline"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <SocialAuthButtons />

      <span className="h-px w-full bg-border" />

      <BackToLandingLink />
    </AuthCard>
  );
};

const config = getLoginFormConfig();

const LoginFormBody = () => (
  <>
    {config.map(({ key, name, autoComplete, required, Field }) => (
      <Field
        key={key}
        name={name}
        autoComplete={autoComplete}
        required={required}
      />
    ))}
  </>
);

export default LoginForm;
