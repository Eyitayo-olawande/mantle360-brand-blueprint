import { PageHero } from "./PageHero";
import { company } from "@/content/company";
import type { LegalSection } from "@/content/legal";

export function LegalPage({ title, lead, sections }: { title: string; lead: string; sections: LegalSection[] }) {
  return (
    <>
      <PageHero eyebrow="Legal" title={title} lead={lead} />
      <div className="container-site max-w-4xl py-16 md:py-24">
        <p className="border-l-2 border-copper bg-card px-4 py-3 text-sm">Last updated: {company.legalPagesUpdated}</p>
        <ol className="mt-12 space-y-10">
          {sections.map((s, i) => (
            <li key={s.heading}>
              <h2 className="text-xl font-semibold tracking-tight text-navy"><span className="mr-3 font-mono text-sm text-copper-ink">{String(i + 1).padStart(2, "0")}</span>{s.heading}</h2>
              <div className="mt-3 space-y-4 leading-relaxed text-muted-foreground">
                {s.body.map((p) => <p key={p}>{p}</p>)}
                {s.list ? <ul className="list-disc space-y-2 pl-6">{s.list.map((item) => <li key={item}>{item}</li>)}</ul> : null}
                {s.after?.map((p) => <p key={p}>{p}</p>)}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </>
  );
}
