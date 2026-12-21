import { useState } from "react";
import { Eyebrow, Section } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const steps = [
  {
    label: "Today",
    title: "An experienced employee holds the knowledge.",
    body: "Adaeze has run operations for fourteen years. Processes, exceptions and supplier relationships all run through her. Much of it was never written down.",
    status: "Knowledge held by one person",
    tone: "navy",
  },
  {
    label: "She leaves",
    title: "Adaeze resigns. Her notice period is four weeks.",
    body: "Fourteen years of experience now has a deadline. The handover document is a few pages long.",
    status: "Four weeks of notice",
    tone: "copper",
  },
  {
    label: "The gaps",
    title: "Her successor inherits the role, not the knowledge.",
    body: "Undocumented processes, incomplete handovers and hard-to-find guidance leave the successor dependent on guesswork. A single meeting cannot recreate years of context.",
    status: "Gaps exposed",
    tone: "copper",
  },
  {
    label: "Connected",
    title: "Structured knowledge gives her successor a foundation.",
    body: "Procedures documented during her tenure, role-specific learning and accessible policies help the successor find guidance and build understanding. The organization still needs conversations, mentoring and a deliberate handover.",
    status: "Knowledge connected",
    tone: "teal",
  },
] as const;

const gaps = [
  "Critical knowledge is undocumented",
  "Important processes depend on one person",
  "Handover information is incomplete",
  "The successor can't find essential guidance",
];

const areas = ["Supplier escalations", "Month-end close", "Quality exceptions", "Vendor contracts", "Shift planning", "Audit preparation"];

// Diagram geometry (viewBox 700 x 420): person on the left, the six areas of know-how in a column,
// the successor on the right.
const PERSON = { x: 84, y: 220 };
const SUCC = { x: 616, y: 220 };
const CHIP = { x: 244, w: 212, h: 42, top: 56, gap: 58 };
const chipY = (i: number) => CHIP.top + i * CHIP.gap;
const chipMid = (i: number) => chipY(i) + CHIP.h / 2;
const curve = (x1: number, y1: number, x2: number, y2: number) => `M ${x1} ${y1} C ${x1 + 90} ${y1}, ${x2 - 90} ${y2}, ${x2} ${y2}`;

type ChipState = "held" | "gap" | "connected";

const toneDot = { navy: "bg-navy", copper: "bg-copper", teal: "bg-primary" } as const;

export function ContinuityExperience() {
  const [step, setStep] = useState(0);
  const s = steps[step] ?? steps[0];
  const gone = step >= 2;
  const leaving = step === 1;
  const connected = step === 3;
  const chipState = (i: number): ChipState => (connected ? "connected" : step === 2 && i % 2 === 0 ? "gap" : "held");
  const personNote = step === 0 ? "14 years" : leaving ? "Leaves in 4 weeks" : "Has left";
  const succNote = step === 2 ? "Inherits the role" : connected ? "Has a foundation" : "";
  const header = ["What Adaeze carries", "What leaves with her", "What the successor inherits", "Organizational knowledge"][step] ?? "";

  return (
    <Section tone="mist" labelledBy="continuity-title" className="overflow-hidden">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>The Knowledge Continuity Experience</Eyebrow>
          <h2 id="continuity-title" className="text-h2 mt-6 text-navy">What leaves when someone leaves?</h2>
          <p className="text-lead mt-6 max-w-md text-muted-foreground">Institutional memory needs more than a last-minute handover. Explore an illustrative transition and what structured knowledge capture can preserve.</p>

          <div role="group" aria-label="Scenario steps" className="mt-10 grid grid-cols-4 border border-navy/25">
            {steps.map((st, i) => (
              <button
                key={st.label}
                type="button"
                aria-pressed={step === i}
                onClick={() => setStep(i)}
                className={cn(
                  "min-h-12 border-r border-navy/25 px-2 py-3 text-left text-xs font-semibold transition-colors last:border-r-0 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary sm:px-3 sm:text-[0.82rem]",
                  step === i ? (i === 3 ? "bg-primary text-primary-foreground" : "bg-navy text-navy-foreground") : "hover:bg-card",
                )}
              >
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
              <button type="button" onClick={() => setStep(0)} className="mt-8 inline-flex min-h-11 items-center text-sm font-semibold text-primary underline underline-offset-4">Replay the scenario</button>
            )}
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="overflow-hidden border border-navy/15 bg-card">
            {/* status bar */}
            <div className="flex items-center justify-between gap-4 border-b border-navy/10 px-4 py-3 text-xs sm:px-6">
              <span className="font-semibold text-navy">Operations · Adaeze</span>
              <span className="flex items-center gap-2 text-muted-foreground">
                <span aria-hidden className={cn("size-2 rounded-full transition-colors duration-500", toneDot[s.tone])} />
                {s.status}
              </span>
            </div>

            {/* desktop and tablet: flow diagram on a dot grid */}
            <div
              className="hidden px-2 py-4 sm:block sm:px-4"
              style={{ backgroundImage: "radial-gradient(color-mix(in oklab, var(--navy) 11%, transparent) 1px, transparent 1px)", backgroundSize: "22px 22px" }}
            >
              <svg viewBox="0 0 700 420" className="w-full" role="img" aria-label={`Diagram: ${s.title}`}>
                <text x="350" y="30" textAnchor="middle" className="fill-slate font-mono text-[13px] uppercase tracking-[0.14em]">{header}</text>

                {/* links: person to areas */}
                {areas.map((a, i) => (
                  <path
                    key={`p${a}`}
                    d={curve(PERSON.x + 38, PERSON.y, CHIP.x, chipMid(i))}
                    fill="none"
                    strokeWidth="1.25"
                    strokeDasharray={leaving ? "4 7" : "0"}
                    className={cn("transition-all duration-700", gone ? "stroke-navy/10" : leaving ? "stroke-copper/70" : "stroke-navy/35")}
                  />
                ))}
                {/* links: areas to successor */}
                {areas.map((a, i) => (
                  <path
                    key={`s${a}`}
                    d={curve(CHIP.x + CHIP.w, chipMid(i), SUCC.x - 34, SUCC.y)}
                    fill="none"
                    strokeWidth={connected ? 1.75 : 1.25}
                    strokeDasharray={connected ? "0" : "3 8"}
                    className={cn("transition-all duration-700", connected ? "stroke-teal" : step === 2 ? "stroke-copper/50" : "stroke-transparent")}
                  />
                ))}

                {/* the six areas of know-how */}
                {areas.map((a, i) => {
                  const st = chipState(i);
                  return (
                    <g key={a} className="transition-all duration-700" style={{ opacity: leaving && i % 2 === 0 ? 0.7 : 1 }}>
                      <rect
                        x={CHIP.x} y={chipY(i)} width={CHIP.w} height={CHIP.h}
                        className={cn("fill-card transition-all duration-700", st === "connected" ? "stroke-teal" : st === "gap" ? "stroke-copper" : "stroke-navy/30")}
                        strokeWidth={st === "held" ? 1 : 1.5}
                        strokeDasharray={st === "gap" ? "5 4" : "0"}
                      />
                      <rect x={CHIP.x + 14} y={chipMid(i) - 5} width="10" height="10" className={cn("transition-all duration-700", st === "connected" ? "fill-teal" : st === "gap" ? "fill-copper" : "fill-navy")} />
                      <text x={CHIP.x + 36} y={chipMid(i) + 5} className="fill-navy text-[16px] font-medium">{a}</text>
                    </g>
                  );
                })}

                {/* person */}
                <g className="transition-opacity duration-700" style={{ opacity: gone ? 0.3 : 1 }}>
                  <circle cx={PERSON.x} cy={PERSON.y} r="42" fill="none" strokeWidth="1" strokeDasharray={gone ? "4 5" : "0"} className="stroke-navy/40" />
                  <circle cx={PERSON.x} cy={PERSON.y} r="34" className="fill-navy" />
                  <circle cx={PERSON.x} cy={PERSON.y - 8} r="9" className="fill-navy-foreground" />
                  <path d={`M ${PERSON.x - 16} ${PERSON.y + 20} q 16 -22 32 0`} className="fill-navy-foreground" />
                </g>
                <text x={PERSON.x} y={PERSON.y + 70} textAnchor="middle" className="fill-navy text-[16px] font-semibold">Adaeze</text>
                <text x={PERSON.x} y={PERSON.y + 91} textAnchor="middle" className={cn("text-[14px] transition-all duration-700", leaving ? "fill-copper-ink" : "fill-slate")}>{personNote}</text>

                {/* successor */}
                <g className="transition-opacity duration-700" style={{ opacity: step === 0 ? 0.16 : leaving ? 0.3 : 1 }}>
                  <circle cx={SUCC.x} cy={SUCC.y} r="34" className={cn("transition-all duration-700", connected ? "fill-teal" : "fill-slate/50")} />
                  <circle cx={SUCC.x} cy={SUCC.y - 8} r="9" className="fill-card" />
                  <path d={`M ${SUCC.x - 16} ${SUCC.y + 20} q 16 -22 32 0`} className="fill-card" />
                  <text x={SUCC.x} y={SUCC.y + 66} textAnchor="middle" className="fill-navy text-[16px] font-semibold">Successor</text>
                  <text x={SUCC.x} y={SUCC.y + 87} textAnchor="middle" className="fill-slate text-[14px]">{succNote}</text>
                </g>
              </svg>
            </div>

            {/* phones: the same story as a readable list */}
            <div className="px-4 py-5 sm:hidden">
              <p className="text-label text-muted-foreground">{header}</p>
              <ul className="mt-4 grid gap-2">
                {areas.map((a, i) => {
                  const st = chipState(i);
                  return (
                    <li
                      key={a}
                      className={cn(
                        "flex items-center gap-3 border bg-card px-3 py-2.5 text-sm font-medium text-navy transition-colors duration-500",
                        st === "connected" ? "border-primary" : st === "gap" ? "border-dashed border-copper" : "border-navy/25",
                      )}
                    >
                      <span aria-hidden className={cn("size-2.5 shrink-0", st === "connected" ? "bg-primary" : st === "gap" ? "bg-copper" : "bg-navy")} />
                      {a}
                    </li>
                  );
                })}
              </ul>
              <p className="mt-4 text-sm text-muted-foreground">
                <span className="font-semibold text-navy">Adaeze:</span> {personNote}
                {succNote ? <> · <span className="font-semibold text-navy">Successor:</span> {succNote}</> : null}
              </p>
            </div>

            {step === 2 ? (
              <ul className="grid gap-px border-t border-navy/10 bg-navy/10 sm:grid-cols-2">
                {gaps.map((g, i) => (
                  <li key={g} className="flex gap-3 bg-card px-4 py-3 text-sm text-navy animate-in fade-in duration-500 sm:px-6" style={{ animationDelay: `${i * 120}ms`, animationFillMode: "both" }}>
                    <span aria-hidden className="mt-1.5 size-2 shrink-0 bg-copper" />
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
