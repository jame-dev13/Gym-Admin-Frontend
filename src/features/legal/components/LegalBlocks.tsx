import type { ReactNode } from "react";
import type { LegalBlock, LegalCalloutTone } from "@/features/legal/types";

const CALLOUT_STYLES: Record<LegalCalloutTone, string> = {
  info: "border-popover-blue/40 bg-popover-blue/5",
  warning: "border-warning/40 bg-warning/5",
  success: "border-success/40 bg-success/5",
};

const renderBlock = (block: LegalBlock, index: number): ReactNode => {
  switch (block.kind) {
    case "paragraph":
      return <p key={index}>{block.text}</p>;

    case "list": {
      const items = block.items.map((item, itemIndex) => (
        <li key={`${item}-${itemIndex}`} className="pl-1">
          {item}
        </li>
      ));

      if (block.ordered) {
        return (
          <ol
            key={index}
            className="flex list-decimal flex-col gap-2 pl-5 marker:font-semibold marker:text-accent"
          >
            {items}
          </ol>
        );
      }

      return (
        <ul
          key={index}
          className="flex list-disc flex-col gap-2 pl-5 marker:text-accent"
        >
          {items}
        </ul>
      );
    }

    case "callout": {
      const style = CALLOUT_STYLES[block.tone];

      return (
        <aside
          key={index}
          role="note"
          className={`rounded-xl border border-l-4 p-4 ${style}`}
        >
          <p className="font-semibold text-text-primary">{block.title}</p>
          <p className="mt-1 text-sm leading-relaxed text-text-secondary">
            {block.text}
          </p>
        </aside>
      );
    }

    case "table":
      return (
        <div
          key={index}
          className="overflow-x-auto rounded-2xl border border-border"
        >
          <table className="min-w-full divide-y divide-border text-left text-sm">
            <caption className="sr-only">{block.caption}</caption>
            <thead className="bg-surface-over/60">
              <tr>
                {block.headers.map((header) => (
                  <th
                    key={header}
                    scope="col"
                    className="px-4 py-3 font-semibold text-text-primary"
                  >
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="align-top">
                  {row.map((cell, cellIndex) => (
                    <td
                      key={cellIndex}
                      className="px-4 py-3 text-text-secondary"
                    >
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "definitions":
      return (
        <dl key={index} className="grid gap-3 sm:grid-cols-2">
          {block.items.map((item) => (
            <div
              key={item.term}
              className="rounded-xl border border-border bg-surface-raised p-4"
            >
              <dt className="font-semibold text-text-primary">{item.term}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-text-secondary">
                {item.description}
              </dd>
            </div>
          ))}
        </dl>
      );

    case "links":
      return (
        <div
          key={index}
          className="rounded-xl border border-border bg-surface-raised p-4"
        >
          {block.title && (
            <p className="text-sm font-semibold text-text-primary">
              {block.title}
            </p>
          )}
          <ul className="mt-2 flex flex-col gap-2 text-sm">
            {block.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent transition-colors hover:text-accent-emphasis hover:underline"
                >
                  {item.label}
                </a>
                {item.description && (
                  <span className="text-text-secondary">
                    {" — "}
                    {item.description}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      );
  }
};

export const LegalBlocks = ({
  blocks,
}: Readonly<{ blocks: readonly LegalBlock[] }>) => (
  <>{blocks.map(renderBlock)}</>
);
