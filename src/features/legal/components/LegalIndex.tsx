import { useEffect, type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_DOCUMENTS,
  LEGAL_LAST_UPDATED,
  LEGAL_PATHS,
  LEGAL_VERSION,
} from "@/features/legal/services/LegalDocuments";
import { useRevealOnScroll } from "@/features/landing-page/hooks/useRevealOnScroll";

const GLANCE_ITEMS = [
  {
    title: "Your membership data",
    text: "Name, email, phone, and address are used to manage your account, your membership, and gym operations.",
  },
  {
    title: "Card data stays with Stripe",
    text: "Online checkout happens on Stripe. Gym Admin never stores card numbers, CVV codes, or full payment credentials.",
  },
  {
    title: "Actions are auditable",
    text: "Administrative actions are recorded with the actor, timestamp, IP address, and user agent for security.",
  },
  {
    title: "No tracking cookies",
    text: "No advertising cookies, no third-party analytics, and no sale of personal data.",
  },
] as const;

const PROVIDER_NAMES = [
  "Stripe",
  "Google",
  "Meta (Facebook)",
  "OpenAI",
] as const;

const revealClassName = (visible: boolean) =>
  `transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
    visible
      ? "translate-y-0 opacity-100"
      : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
  }`;

const RevealItem = ({
  children,
  delay = 0,
  className = "",
}: Readonly<{
  children: ReactNode;
  delay?: number;
  className?: string;
}>) => {
  const { ref, visible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`${revealClassName(visible)} ${className}`}
    >
      {children}
    </div>
  );
};

const LegalIndex = () => {
  useEffect(() => {
    window.document.title = "Gym Admin | Legal center";
  }, []);

  return (
    <>
      <section className="border-b border-border bg-[radial-gradient(circle_at_50%_-20%,rgba(34,211,238,0.15),transparent_55%)]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:py-20">
          <RevealItem>
            <div className="flex max-w-3xl flex-col gap-5">
              <p className="text-xs font-bold tracking-widest text-accent uppercase">
                Legal center
              </p>
              <h1 className="text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
                The rules, your data, and the cookies we use.
              </h1>
              <p className="text-lg leading-relaxed text-text-secondary">
                Gym Admin handles member accounts, subscriptions, payments,
                comment moderation, and audit logs. Stripe, Google, Meta
                (Facebook), and OpenAI support specific parts of the service.
                Here is exactly what that means for you, in plain language.
              </p>
              <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-secondary">
                <div className="inline-flex gap-1">
                  <dt>Last updated</dt>
                  <dd className="text-text-primary">{LEGAL_LAST_UPDATED}</dd>
                </div>
                <div className="inline-flex gap-1">
                  <dt>Version</dt>
                  <dd className="text-text-primary">{LEGAL_VERSION}</dd>
                </div>
                <div className="inline-flex gap-1">
                  <dt>Cookies</dt>
                  <dd className="text-text-primary">No tracking cookies</dd>
                </div>
              </dl>
            </div>
          </RevealItem>
        </div>
      </section>

      <section
        aria-labelledby="legal-documents-title"
        className="mx-auto w-full max-w-6xl px-4 py-16"
      >
        <RevealItem>
          <div className="flex flex-col gap-3">
            <p className="text-sm font-bold tracking-widest text-accent uppercase">
              Documents
            </p>
            <h2
              id="legal-documents-title"
              className="text-2xl font-extrabold tracking-tight sm:text-3xl"
            >
              Three documents, one place
            </h2>
            <p className="max-w-2xl text-text-secondary">
              Each document covers a different part of the service. Read the one
              you need, or start with the summary below.
            </p>
          </div>
        </RevealItem>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {LEGAL_DOCUMENTS.map((document, index) => (
            <RevealItem
              key={document.id}
              delay={Math.min(index * 80, 240)}
              className="h-full"
            >
              <article className="flex h-full flex-col gap-5 rounded-2xl border border-border bg-surface-raised p-6 transition-colors hover:border-border-emphasis">
                <div className="flex flex-col gap-2">
                  <p className="text-xs font-bold tracking-widest text-text-tertiary uppercase">
                    {document.eyebrow}
                  </p>
                  <h3 className="text-xl font-bold">{document.title}</h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {document.description}
                  </p>
                </div>
                <ul className="flex list-disc flex-col gap-2 pl-5 text-sm marker:text-accent">
                  {document.keyPoints.map((point) => (
                    <li key={point} className="text-text-secondary">
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex items-center justify-between gap-4 border-t border-border pt-4 text-xs text-text-tertiary">
                  <span>
                    {document.readingMinutes} min read ·{" "}
                    {document.sections.length} sections
                  </span>
                  <Link
                    to={document.path}
                    className="inline-flex items-center gap-1 font-semibold text-accent transition-colors hover:text-accent-emphasis"
                    aria-label={`Read the ${document.title}`}
                  >
                    Read
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </RevealItem>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="legal-glance-title"
        className="border-y border-border bg-surface-raised/40"
      >
        <div className="mx-auto w-full max-w-6xl px-4 py-16">
          <RevealItem>
            <div className="flex flex-col gap-3">
              <p className="text-sm font-bold tracking-widest text-accent uppercase">
                At a glance
              </p>
              <h2
                id="legal-glance-title"
                className="text-2xl font-extrabold tracking-tight sm:text-3xl"
              >
                What the app does with your information
              </h2>
            </div>
          </RevealItem>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GLANCE_ITEMS.map(({ title, text }, index) => (
              <RevealItem
                key={title}
                delay={Math.min(index * 80, 240)}
                className="h-full"
              >
                <article className="flex h-full flex-col gap-2 rounded-2xl border border-border bg-surface-raised p-5">
                  <h3 className="font-bold text-text-primary">{title}</h3>
                  <p className="text-sm leading-relaxed text-text-secondary">
                    {text}
                  </p>
                </article>
              </RevealItem>
            ))}
          </div>
          <p className="mt-6 text-sm text-text-secondary">
            Providers involved: {PROVIDER_NAMES.join(", ")}.{" "}
            <Link
              to={`${LEGAL_PATHS.privacy}#providers`}
              className="font-medium text-accent transition-colors hover:text-accent-emphasis hover:underline"
            >
              See what each provider processes
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16">
        <div className="grid gap-4 tab:grid-cols-2">
          <RevealItem className="h-full">
            <article className="flex h-full flex-col gap-3 rounded-2xl border border-border bg-surface-raised p-6">
              <h2 className="text-xl font-bold">Your privacy rights</h2>
              <p className="text-text-secondary">
                You can access, correct, delete, or object to the processing of
                your personal data. The Privacy Policy explains each right and how
                to exercise it.
              </p>
              <Link
                to={`${LEGAL_PATHS.privacy}#rights`}
                className="inline-flex w-fit items-center gap-2 font-semibold text-accent transition-colors hover:text-accent-emphasis"
              >
                Read your rights
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </article>
          </RevealItem>

          <RevealItem delay={100} className="h-full">
            <article className="flex h-full flex-col gap-3 rounded-2xl border border-accent/30 bg-accent/5 p-6">
              <h2 className="text-xl font-bold">Need help?</h2>
              <p className="text-text-secondary">
                Questions about a document, a membership, or a payment? Write to
                our legal contact and include the document name in your message.
              </p>
              <a
                href={`mailto:${LEGAL_CONTACT_EMAIL}`}
                className="inline-flex w-fit items-center gap-2 font-semibold text-accent transition-colors hover:text-accent-emphasis"
              >
                {LEGAL_CONTACT_EMAIL}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          </RevealItem>
        </div>
      </section>
    </>
  );
};

export default LegalIndex;
