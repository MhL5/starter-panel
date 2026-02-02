"use client";

import { cn } from "@/lib/utils";

export interface LegalSection {
  id: string;
  title: string;
  content: string | string[];
  subsections?: LegalSubsection[];
}

export interface LegalSubsection {
  id: string;
  title: string;
  content: string | string[];
  items?: string[];
}

export interface LegalTableRow {
  cells: string[];
}

export interface LegalTable {
  headers: string[];
  rows: LegalTableRow[];
}

export type LegalDocumentContent = {
  title: string;
  subtitle?: string;
  effectiveDate: string;
  lastUpdated: string;
  introduction?: string;
  tableOfContents?: string[];
  sections: LegalSection[];
  acknowledgment?: string;
  version?: string;
};

type LegalDocumentProps = {
  content: LegalDocumentContent;
  className?: string;
};

function renderContent(content: string | string[]): React.ReactNode {
  if (Array.isArray(content)) {
    return content.map((paragraph, index) => (
      <p key={index} className="mb-4 leading-relaxed">
        {paragraph}
      </p>
    ));
  }
  return <p className="mb-4 leading-relaxed">{content}</p>;
}

function renderItems(items: string[]): React.ReactNode {
  return (
    <ul className="mb-4 list-disc space-y-2 pl-6">
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

function TableOfContents({ items }: { items: string[] }) {
  return (
    <nav className="mb-8 rounded-lg border border-border bg-muted/30 p-6">
      <h2 className="mb-4 text-lg font-semibold">{"Table of Contents"}</h2>
      <ol className="list-decimal space-y-1 pl-6 text-sm">
        {items.map((item, index) => (
          <li key={index}>
            <a
              href={`#section-${index + 1}`}
              className="text-muted-foreground transition-colors hover:text-primary"
            >
              {item}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function Section({ section, index }: { section: LegalSection; index: number }) {
  return (
    <section id={`section-${index + 1}`} className="mb-8">
      <h2 className="mb-4 text-2xl font-semibold">{section.title}</h2>
      {renderContent(section.content)}
      {section.subsections?.map((subsection, subIndex) => (
        <div key={subIndex} className="mb-4 ml-0">
          <h3 className="mb-2 text-xl font-medium">{subsection.title}</h3>
          {renderContent(subsection.content)}
          {subsection.items && renderItems(subsection.items)}
        </div>
      ))}
    </section>
  );
}

export function LegalDocument({ content, className }: LegalDocumentProps) {
  return (
    <main
      className={cn(
        "min-h-screen bg-background font-body text-foreground antialiased",
        className,
      )}
    >
      <div className="container mx-auto max-w-4xl px-4 py-16 sm:py-24">
        <header className="mb-8">
          <h1 className="mb-2 text-4xl font-bold tracking-tight">
            {content.title}
          </h1>
          {content.subtitle && (
            <p className="mb-4 text-xl text-muted-foreground">
              {content.subtitle}
            </p>
          )}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
            <span>{content.effectiveDate}</span>
            <span>{"•"}</span>
            <span>{content.lastUpdated}</span>
          </div>
        </header>

        {content.introduction && (
          <div className="mb-8 rounded-lg border border-border bg-muted/30 p-6">
            <p className="leading-relaxed">{content.introduction}</p>
          </div>
        )}

        {content.tableOfContents && content.tableOfContents.length > 0 && (
          <TableOfContents items={content.tableOfContents} />
        )}

        <div className="prose max-w-none prose-slate dark:prose-invert">
          {content.sections.map((section, index) => (
            <Section key={section.id} section={section} index={index} />
          ))}
        </div>

        {content.acknowledgment && (
          <div className="mt-12 rounded-lg border border-border bg-muted/30 p-6">
            <p className="leading-relaxed font-medium">
              {content.acknowledgment}
            </p>
          </div>
        )}

        {(content.lastUpdated || content.version) && (
          <footer className="mt-8 border-t border-border pt-6 text-sm text-muted-foreground">
            {content.lastUpdated && <p>{content.lastUpdated}</p>}
            {content.version && <p>{content.version}</p>}
          </footer>
        )}
      </div>
    </main>
  );
}

export default LegalDocument;
