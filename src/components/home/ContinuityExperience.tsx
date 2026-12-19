import { useState } from "react";
import { Eyebrow, Section } from "@/components/site/primitives";
import { cn, r2 } from "@/lib/utils";

const steps = [
  {
    label: "Today",
    title: "An experienced employee holds the knowledge.",
    body: "Adaeze has run operations for fourteen years. Processes, exceptions and supplier relationships all run through her. Much of it was never written down.",
  },
  {
    label: "She leaves",
    title: "Adaeze resigns. Her notice period is four weeks.",
    body: "Fourteen years of experience now has a deadline. The handover document is a few pages long.",
  },
  {
    label: "The gaps",
    title: "Her successor inherits the role, not the knowledge.",
    body: "Undocumented processes, incomplete handovers and hard-to-find guidance leave the successor dependent on guesswork. A single meeting cannot recreate years of context.",
  },
  {
    label: "Connected",
    title: "Structured knowledge gives her successor a foundation.",
    body: "Procedures documented during her tenure, role-specific learning and accessible policies help the successor find guidance and build understanding. The organization still needs conversations, mentoring and a deliberate handover.",
  },
];

const gaps = [
  "Critical knowledge is undocumented",
  "Important processes depend on one person",
  "Handover information is incomplete",
  "The successor can't find essential guidance",
];

const C = { x: 300, y: 230 };
const procs = ["Supplier escalations", "Month-end close", "Quality exceptions", "Vendor contracts", "Shift planning", "Audit preparation"].map((label, i) => {
  const a = ((i * 60 - 60) * Math.PI) / 180;
  return { label, x: r2(C.x + 190 * Math.cos(a)), y: r2(C.y + 165 * Math.sin(a)) };
});
const SUCC = { x: 700, y: 230 };

export function ContinuityExperience() {
  const [step, setStep] = useState(0);
  const s = steps[step] ?? steps[0]!;
  const left = step >= 1;
  const fray = step === 1 || step === 2;
  const connected = step === 3;

  return (
    <Section tone="mist" labelledBy="continuity-title" className="overflow-hidden">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>The Knowledge Continuity Experience</Eyebrow>
          <h2 id="continuity-title" className="text-h2 mt-6 text-navy">What leaves when someone leaves?</h2>
          <p className="text-lead mt-6 max-w-md text-muted-foreground">Institutional memory needs more than a last-minute handover. Explore an illustrative transition and what structured knowledge capture can preserve.</p>

          <div role="group" aria-label="Scenario steps" className="mt-10 grid grid-cols-4 border border-navy/20">
            {steps.map((st, i) => (
              <button
                key={st.label}
                type="button"
                aria-pressed={step === i}
                onClick={() => setStep(i)}
                className={cn(
                  "border-r border-navy/20 px-2 py-3 text-left text-xs font-semibold last:border-r-0 transition-colors sm:px-4 sm:text-sm",
                  step === i ? (i === 3 ? "bg-primary text-primary-foreground" : "bg-navy text-navy-foreground") : "hover:bg-card",
                )}
              >
                <span className="block font-mono text-[10px] opacity-60">0{i + 1}</span>
                {st.label}
              </button>
            ))}
          </div>

          <div aria-live="polite" key={step} className="mt-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <h3 className="text-h3 text-navy">{s.title}</h3>
            <p className="mt-4 leading-relaxed text-foreground/80">{s.body}</p>
            {step < 3 ? (
              <button type="button" onClick={() => setStep(step + 1)} className="mt-8 inline-flex h-12 items-center bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-navy">
                {step === 2 ? "Connect the knowledge" : "Continue"} →
              </button>
            ) : (
              <button type="button" onClick={() => setStep(0)} className="mt-8 text-sm font-semibold text-primary underline underline-offset-4">Replay the scenario</button>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="relative border border-navy/10 bg-card p-2 sm:p-6">
            <svg viewBox="0 0 800 460" className="w-full" role="img" aria-label={`Diagram: ${s.title}`}>
              {/* process links */}
              {procs.map((p, i) => (
                <line
                  key={`l${i}`}
                  x1={C.x} y1={C.y} x2={p.x} y2={p.y}
                  strokeWidth={connected ? 1.5 : 1}
                  strokeDasharray={fray ? "4 8" : "0"}
                  className={cn("transition-all duration-700", connected ? "stroke-teal" : fray ? "stroke-copper/60" : "stroke-navy/40")}
                />
              ))}
              {/* successor link */}
              <line x1={C.x} y1={C.y} x2={SUCC.x} y2={SUCC.y} strokeWidth="1.5" strokeDasharray={connected ? "0" : "3 9"}
                className={cn("transition-all duration-700", connected ? "stroke-teal" : left ? "stroke-navy/20" : "stroke-transparent")} />

              {procs.map((p, i) => (
                <g key={p.label} className="transition-all duration-700" style={{ opacity: fray && i % 2 === 0 ? 0.45 : 1 }}>
                  <rect x={p.x - 6} y={p.y - 6} width="12" height="12" className={connected ? "fill-teal" : "fill-navy"} />
                  <text x={p.x + (p.x > C.x ? 14 : p.x < C.x - 10 ? -14 : 0)} y={p.y + (Math.abs(p.x - C.x) < 10 ? -14 : 4)} textAnchor={p.x > C.x + 10 ? "start" : p.x < C.x - 10 ? "end" : "middle"} className="fill-slate text-[13px]">
                    {p.label}
                  </text>
                </g>
              ))}

              {/* center: person → knowledge base */}
              <g className="transition-opacity duration-700" style={{ opacity: connected ? 0 : left ? 0.25 : 1 }}>
                <circle cx={C.x} cy={C.y} r="36" className="fill-navy" />
                <circle cx={C.x} cy={C.y - 8} r="9" className="fill-navy-foreground" />
                <path d={`M ${C.x - 16} ${C.y + 20} q 16 -22 32 0`} className="fill-navy-foreground" />
                <text x={C.x} y={C.y + 60} textAnchor="middle" className="fill-navy text-[13px] font-semibold">{left ? "Adaeze · has left" : "Adaeze · 14 years"}</text>
              </g>
              <g className="transition-all duration-700" style={{ opacity: connected ? 1 : 0 }}>
                <rect x={C.x - 40} y={C.y - 40} width="80" height="80" className="fill-navy" />
                <rect x={C.x - 48} y={C.y - 48} width="96" height="96" fill="none" className="stroke-copper" strokeWidth="1" />
                {[0, 1, 2].map((r) => <line key={r} x1={C.x - 22} x2={C.x + 22} y1={C.y - 12 + r * 12} y2={C.y - 12 + r * 12} className="stroke-navy-foreground/70" strokeWidth="2" />)}
                <text x={C.x} y={C.y + 70} textAnchor="middle" className="fill-navy text-[13px] font-semibold">Organizational knowledge</text>
              </g>

              {/* successor */}
              <g className="transition-opacity duration-700" style={{ opacity: left ? 1 : 0 }}>
                <circle cx={SUCC.x} cy={SUCC.y} r="28" className={connected ? "fill-teal" : "fill-slate/40"} />
                <circle cx={SUCC.x} cy={SUCC.y - 6} r="7" className="fill-card" />
                <path d={`M ${SUCC.x - 12} ${SUCC.y + 15} q 12 -17 24 0`} className="fill-card" />
                <text x={SUCC.x} y={SUCC.y + 50} textAnchor="middle" className="fill-navy text-[13px] font-semibold">Successor</text>
              </g>
            </svg>

            {step === 2 ? (
              <ul className="mt-4 grid gap-2 sm:absolute sm:right-6 sm:top-6 sm:mt-0 sm:w-60">
                {gaps.map((g, i) => (
                  <li key={g} className="flex gap-3 border-l-2 border-copper bg-card/95 px-3 py-2 text-sm animate-in fade-in slide-in-from-right-2" style={{ animationDelay: `${i * 120}ms`, animationFillMode: "both" }}>
                    <span className="font-mono text-xs text-copper-ink">0{i + 1}</span>
                    {g}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Illustrative scenario. Software does not capture every form of tacit knowledge or replace good handover practice, documentation habits and leadership commitment.
          </p>
        </div>
      </div>
    </Section>
  );
}
