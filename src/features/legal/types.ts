export type LegalDocumentId = "terms" | "privacy" | "cookies";

export type LegalCalloutTone = "info" | "warning" | "success";

export type LegalBlock =
  | Readonly<{
      kind: "paragraph";
      text: string;
    }>
  | Readonly<{
      kind: "list";
      items: readonly string[];
      ordered?: boolean;
    }>
  | Readonly<{
      kind: "callout";
      tone: LegalCalloutTone;
      title: string;
      text: string;
    }>
  | Readonly<{
      kind: "table";
      caption: string;
      headers: readonly string[];
      rows: readonly (readonly string[])[];
    }>
  | Readonly<{
      kind: "definitions";
      items: readonly Readonly<{ term: string; description: string }>[];
    }>
  | Readonly<{
      kind: "links";
      title?: string;
      items: readonly Readonly<{
        label: string;
        href: string;
        description?: string;
      }>[];
    }>;

export type LegalSection = Readonly<{
  id: string;
  title: string;
  blocks: readonly LegalBlock[];
}>;

export type LegalDocument = Readonly<{
  id: LegalDocumentId;
  path: string;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  updatedAt: string;
  version: string;
  readingMinutes: number;
  keyPoints: readonly string[];
  sections: readonly LegalSection[];
}>;
