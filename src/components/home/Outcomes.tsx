import { Eyebrow, Reveal, Section } from "@/components/site/primitives";
import { r2 } from "@/lib/utils";

const outcomes = [
  ["Preserve critical institutional knowledge", "A structured library keeps documented guidance accessible beyond an individual tenure."],
  ["Develop people deliberately", "Learning paths and training nominations give development a clear structure."],
  ["Strengthen policy accountability", "Acknowledgement records show who accepted a policy, while assessments check understanding."],
  ["Make learning progress measurable", "Completion and departmental reporting make development activity visible."],
  ["Improve organizational readiness", "Assessment results help identify where people need further preparation."],
  ["Understand performance", "Connected learning, assessment and policy measures inform management follow-up, not a guarantee of business results."],
];

function Glyph({ i }: { i: number }) {
  return (
    <svg viewBox="0 0 40 40" className="size-10 shrink-0 text-copper" aria-hidden>
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeOpacity="0.35" />
      {Array.from({ length: i + 1 }).map((_, k) => {
        const a = ((k * (360 / (i + 1)) - 90) * Math.PI) / 180;
        return <circle key={k} cx={r2(20 + 18 * Math.cos(a))} cy={r2(20 + 18 * Math.sin(a))} r="2.5" fill="currentColor" />;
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
        <h2 id="out-title" className="text-h2 mt-6">Connected capabilities. Clearer decisions.</h2>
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
