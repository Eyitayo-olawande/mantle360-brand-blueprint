import { Eyebrow, Reveal, Section } from "@/components/site/primitives";

const outcomes = [
  ["Preserve critical institutional knowledge", "What the organization learns stays with the organization."],
  ["Improve employee readiness", "People are prepared for their roles sooner and more consistently."],
  ["Strengthen policy accountability", "A clear record of who acknowledged what, and when."],
  ["Make learning progress measurable", "Development moves from assumption to evidence."],
  ["Improve management visibility into capability gaps", "Leaders see where to act before gaps affect performance."],
];

function Glyph({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 40 40" className="size-10 shrink-0 text-copper" aria-hidden>
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      {Array.from({ length: i + 1 }).map((_, k) => {
        const a = ((k * (360 / (i + 1)) - 90) * Math.PI) / 180;
        return <circle key={k} cx={20 + 18 * Math.cos(a)} cy={20 + 18 * Math.sin(a)} r="2.5" fill="currentColor" />;
      })}
      <circle cx="20" cy="20" r="3" fill="currentColor" />
    </svg>
  );
}

export function Outcomes() {
  return (
    <Section tone="navy" labelledBy="out-title">
      <div className="max-w-3xl">
        <Eyebrow>Business outcomes</Eyebrow>
        <h2 id="out-title" className="text-h2 mt-6">Better-connected organizations are better equipped to perform.</h2>
      </div>
      <ol className="mt-16">
        {outcomes.map(([t, b], i) => (
          <Reveal as="li" key={t} delay={i * 80} className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-6 border-t border-navy-foreground/15 py-8 md:grid-cols-[auto_minmax(0,1.6fr)_minmax(0,1fr)] md:items-center md:gap-10">
            <Glyph i={i} />
            <p className="text-[clamp(1.375rem,3vw,2.5rem)] font-semibold leading-tight tracking-tight">{t}</p>
            <p className="col-start-2 text-navy-foreground/65 md:col-start-3">{b}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
