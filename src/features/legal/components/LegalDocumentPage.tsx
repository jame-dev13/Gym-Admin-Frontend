import { useEffect } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { LegalBlocks } from "@/features/legal/components/LegalBlocks";
import {
  LEGAL_CONTACT_EMAIL,
  LEGAL_DOCUMENTS,
  LEGAL_PATHS,
} from "@/features/legal/services/LegalDocuments";
import { useRevealOnScroll } from "@/features/landing-page/hooks/useRevealOnScroll";
import type { LegalDocument, LegalSection } from "@/features/legal/types";

type LegalDocumentPageProps = Readonly<{
  legalDocument: LegalDocument;
}>;

const revealClassName = (visible: boolean, extra = "") =>
  `transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none ${
    visible
      ? "translate-y-0 opacity-100"
      : "translate-y-6 opacity-0 motion-reduce:translate-y-0 motion-reduce:opacity-100"
  } ${extra}`;

const TableOfContents = ({
  sections,
}: Readonly<{ sections: readonly LegalSection[] }>) => (
  <ol className="flex flex-col gap-2 text-sm">
    {sections.map((section, index) => (
      <li key={section.id} className="flex gap-2">
        <span className="w-5 shrink-0 text-right text-xs text-text-tertiary tabular-nums">
          {index + 1}.
        </span>
        <a
          href={`#${section.id}`}
          className="text-text-secondary transition-colors hover:text-accent"
        >
          {section.title}
        </a>
      </li>
    ))}
  </ol>
);

const LegalDocumentSection = ({
  section,
}: Readonly<{ section: LegalSection }>) => {
  const { ref, visible } = useRevealOnScroll<HTMLHeadingElement>();

  return (
    <section
      id={section.id}
      aria-labelledby={`${section.id}-title`}
      className={`scroll-mt-24 ${revealClassName(visible)}`}
    >
      <h2
        ref={ref}
        id={`${section.id}-title`}
        className="text-xl font-bold tracking-tight text-text-primary sm:text-2xl"
      >
        {section.title}
      </h2>
      <div className="mt-4 flex flex-col gap-4 leading-relaxed text-text-secondary">
        <LegalBlocks blocks={section.blocks} />
      </div>
    </section>
  );
};

const RelatedDocumentCard = ({
  item,
}: Readonly<{ item: LegalDocument }>) => {
  const { ref, visible } = useRevealOnScroll<HTMLDivElement>();

  return (
    <div ref={ref} className={revealClassName(visible)}>
      <Link
        to={item.path}
        className="flex items-center gap-3 rounded-2xl border border-border bg-surface-raised p-4 transition-colors hover:border-accent"
      >
        <span className="flex min-w-0 flex-col">
          <span className="font-semibold text-text-primary">{item.title}</span>
          <span className="text-sm text-text-secondary">
            {item.readingMinutes} min read
          </span>
        </span>
        <ArrowRight
          size={16}
          aria-hidden="true"
          className="ml-auto shrink-0 text-text-tertiary"
        />
      </Link>
    </div>
  );
};

const HelpSection = () => {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="legal-document-help-title"
      className={`mt-12 rounded-2xl border border-border bg-surface-raised p-6 ${revealClassName(visible)}`}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h2
            id="legal-document-help-title"
            className="font-semibold text-text-primary"
          >
            Need help with this document?
          </h2>
          <p className="text-sm text-text-secondary">
            Write to{" "}
            <a
              href={`mailto:${LEGAL_CONTACT_EMAIL}`}
              className="font-medium text-accent transition-colors hover:text-accent-emphasis"
            >
              {LEGAL_CONTACT_EMAIL}
            </a>{" "}
            and include the document name in your message.
          </p>
        </div>
        <Link
          to={LEGAL_PATHS.index}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-border-emphasis px-5 py-2.5 text-sm font-semibold text-text-primary transition-colors hover:border-accent hover:text-accent"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Back to legal center
        </Link>
      </div>
    </section>
  );
};

const RelatedDocumentsSection = ({
  documents,
}: Readonly<{ documents: readonly LegalDocument[] }>) => {
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      ref={ref}
      aria-labelledby="related-documents-title"
      className={`mt-10 tab:hidden ${revealClassName(visible)}`}
    >
      <h2
        id="related-documents-title"
        className="text-lg font-bold text-text-primary"
      >
        Related documents
      </h2>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {documents.map((item) => (
          <RelatedDocumentCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export const LegalDocumentPage = ({
  legalDocument,
}: LegalDocumentPageProps) => {
  const relatedDocuments = LEGAL_DOCUMENTS.filter(
    (item) => item.id !== legalDocument.id,
  );

  useEffect(() => {
    window.document.title = `Gym Admin | ${legalDocument.title}`;
  }, [legalDocument.title]);

  return (
    <article aria-labelledby="legal-document-title">
      <header className="border-b border-border bg-surface-raised/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-text-secondary">
              <li>
                <Link to="/" className="transition-colors hover:text-accent">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-text-tertiary">
                /
              </li>
              <li>
                <Link
                  to={LEGAL_PATHS.index}
                  className="transition-colors hover:text-accent"
                >
                  Legal center
                </Link>
              </li>
              <li aria-hidden="true" className="text-text-tertiary">
                /
              </li>
              <li aria-current="page" className="text-text-primary">
                {legalDocument.shortTitle}
              </li>
            </ol>
          </nav>

          <div className="flex flex-col gap-5">
            <p className="text-xs font-bold tracking-widest text-accent uppercase">
              {legalDocument.eyebrow}
            </p>
            <h1
              id="legal-document-title"
              className="max-w-3xl text-3xl font-extrabold tracking-tight text-balance sm:text-4xl"
            >
              {legalDocument.title}
            </h1>
            <p className="max-w-3xl text-lg leading-relaxed text-text-secondary">
              {legalDocument.description}
            </p>
            <dl className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-secondary">
              <div className="inline-flex gap-1">
                <dt>Last updated</dt>
                <dd className="text-text-primary">{legalDocument.updatedAt}</dd>
              </div>
              <div className="inline-flex gap-1">
                <dt>Reading time</dt>
                <dd className="text-text-primary">
                  {legalDocument.readingMinutes} min
                </dd>
              </div>
              <div className="inline-flex gap-1">
                <dt>Version</dt>
                <dd className="text-text-primary">{legalDocument.version}</dd>
              </div>
            </dl>
          </div>
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-12 tab:grid-cols-[minmax(0,1fr)_15rem] tab:py-16">
        <div className="min-w-0">
          <details className="mb-8 rounded-2xl border border-border bg-surface-raised p-4 tab:hidden">
            <summary className="cursor-pointer font-semibold text-text-primary">
              On this page
            </summary>
            <div className="mt-4">
              <TableOfContents sections={legalDocument.sections} />
            </div>
          </details>

          <div className="flex flex-col gap-10">
            {legalDocument.sections.map((section) => (
              <LegalDocumentSection key={section.id} section={section} />
            ))}
          </div>

          <HelpSection />

          <RelatedDocumentsSection documents={relatedDocuments} />
        </div>

        <aside className="hidden tab:block">
          <nav
            aria-label="On this page"
            className="sticky top-24 rounded-2xl border border-border bg-surface-raised p-5"
          >
            <p className="text-xs font-bold tracking-widest text-text-tertiary uppercase">
              On this page
            </p>
            <div className="mt-4">
              <TableOfContents sections={legalDocument.sections} />
            </div>

            <div className="mt-6 border-t border-border pt-6">
              <p className="text-xs font-bold tracking-widest text-text-tertiary uppercase">
                Related documents
              </p>
              <ul className="mt-3 flex flex-col gap-3">
                {relatedDocuments.map((item) => (
                  <li key={item.id}>
                    <Link
                      to={item.path}
                      className="text-sm text-text-secondary transition-colors hover:text-accent"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </aside>
      </div>
    </article>
  );
};
