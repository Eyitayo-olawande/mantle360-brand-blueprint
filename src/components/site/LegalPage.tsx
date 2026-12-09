import { PageHero } from "./PageHero";

export function LegalPage({ title, sections }: { title: string; sections: { heading: string; body: string }[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead="Draft placeholder. The final, reviewed text will replace this page before launch." />
      <div className="container-site max-w-4xl py-16 md:py-24">
        <p className="border-l-2 border-copper bg-card px-4 py-3 text-sm">This document is a placeholder and is not yet in effect.</p>
        <ol className="mt-12 space-y-10">
          {sections.map((s, i) => (
            <li key={s.heading}>
              <h2 className="text-xl font-semibold tracking-tight text-navy"><span className="mr-3 font-mono text-sm text-copper-ink">{String(i + 1).padStart(2, "0")}</span>{s.heading}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
