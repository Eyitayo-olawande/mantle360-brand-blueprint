import { Eyebrow, Reveal, Section } from "@/components/site/primitives";

const layers = [
  { verb: "Preserve", object: "knowledge", body: "Capture policies, procedures and experience in one structured place." },
  { verb: "Develop", object: "people", body: "Turn that knowledge into onboarding, learning paths and development." },
  { verb: "Strengthen", object: "accountability", body: "Record acknowledgement and evidence understanding through assessment." },
  { verb: "Understand", object: "performance", body: "See capability, progress and gaps across the organization." },
];

export function ValueStrata() {
  return (
    <Section tone="ivory" labelledBy="how-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>How it works</Eyebrow>
          <h2 id="how-title" className="text-h2 mt-6 text-navy">Each layer builds on the one beneath it.</h2>
          <p className="mt-6 max-w-sm leading-relaxed text-muted-foreground">Performance rests on accountability, accountability on development, and development on knowledge the organization keeps.</p>
        </div>
        <ol className="flex flex-col-reverse lg:col-span-8">
          {layers.map((l, i) => (
            <Reveal as="li" key={l.verb} delay={i * 120} className="relative">
              <div
                className="grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-4 border-t border-navy/15 py-7 md:grid-cols-[4rem_minmax(0,1fr)_minmax(0,18rem)] md:py-9"
                style={{ paddingLeft: `calc(${i} * clamp(0px, 3vw, 3rem))` }}
              >
                <span className="font-mono text-sm text-copper-ink">0{i + 1}</span>
                <p className="text-h2 text-navy">
                  {l.verb} <span className="text-primary">{l.object}</span>
                </p>
                <p className="col-start-2 text-sm leading-relaxed text-muted-foreground md:col-start-3">{l.body}</p>
              </div>
              <span aria-hidden className="absolute bottom-0 left-0 h-full w-px bg-copper/50" style={{ left: `calc(${i} * clamp(0px, 3vw, 3rem))` }} />
            </Reveal>
          ))}
        </ol>
      </div>
    </Section>
  );
}
