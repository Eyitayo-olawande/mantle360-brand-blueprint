import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { Eyebrow, Section } from "@/components/site/primitives";
import { cn, r2 } from "@/lib/utils";

const C = 250;
const R = 180;
const pos = capabilities.map((_, i) => {
  const a = ((i * 60 - 90) * Math.PI) / 180;
  return { x: r2(C + R * Math.cos(a)), y: r2(C + R * Math.sin(a)) };
});

export function Ecosystem() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cap = capabilities[active] ?? capabilities[0]!;
  const activeIds = new Set([cap.id, ...cap.connects]);

  const onKey = (e: KeyboardEvent) => {
    const n = capabilities.length;
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (active + 1) % n;
    if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = (active - 1 + n) % n;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = n - 1;
    if (next >= 0) {
      e.preventDefault();
      setActive(next);
      tabs.current[next]?.focus();
    }
  };

  return (
    <Section tone="navy" labelledBy="eco-title" className="overflow-hidden">
      <div className="max-w-3xl">
        <Eyebrow>The Mantle360 ecosystem</Eyebrow>
        <h2 id="eco-title" className="text-h2 mt-6">
          One connected platform. <span className="text-navy-foreground/55">Six organizational capabilities.</span>
        </h2>
      </div>
      <p className="mt-6 max-w-2xl leading-relaxed text-navy-foreground/75">A shared organizational foundation connects the library, development activity and accountability records. Select a capability to see its role in the whole.</p>

      <div className="mt-14 grid min-w-0 items-center gap-10 lg:mt-20 lg:grid-cols-12">
        {/* Ring (desktop/tablet) */}
        <div className="relative hidden md:block lg:col-span-6">
          <svg viewBox="0 0 500 500" className="mx-auto w-full max-w-[32rem]" aria-hidden>
            <circle cx={C} cy={C} r={R} fill="none" className="stroke-navy-foreground/15" strokeWidth="1" />
            <circle cx={C} cy={C} r={R - 70} fill="none" className="stroke-navy-foreground/[0.07]" strokeWidth="1" strokeDasharray="2 6" />
            {capabilities.map((c, i) => {
              const p = pos[i]!;
              const lit = activeIds.has(c.id);
              return (
                <line key={`s${c.id}`} x1={C} y1={C} x2={p.x} y2={p.y} strokeWidth="1"
                  className={cn("transition-all duration-500", i === active ? "stroke-copper" : lit ? "stroke-teal-bright/70" : "stroke-navy-foreground/10")} />
              );
            })}
            {cap.connects.map((id) => {
              const j = capabilities.findIndex((c) => c.id === id);
              const a = pos[active]!;
              const b = pos[j];
              if (!b) return null;
              return <path key={`c${id}`} d={`M ${a.x} ${a.y} Q ${C} ${C} ${b.x} ${b.y}`} fill="none" className="stroke-teal-bright/60" strokeWidth="1" strokeDasharray="3 4" />;
            })}
            <circle cx={C} cy={C} r="54" className="fill-navy-deep stroke-navy-foreground/20" strokeWidth="1" />
            <text x={C} y={C - 2} textAnchor="middle" className="fill-navy-foreground text-[15px] font-bold tracking-tight">MANTLE360</text>
            <text x={C} y={C + 16} textAnchor="middle" className="fill-navy-foreground/50 font-mono text-[8px] uppercase tracking-[0.2em]">platform</text>
          </svg>
          {capabilities.map((c, i) => {
            const p = pos[i]!;
            const lit = activeIds.has(c.id);
            return (
              <button
                key={c.id}
                type="button"
                tabIndex={-1}
                aria-hidden
                onClick={() => setActive(i)}
                style={{ left: `${(p.x / 500) * 100}%`, top: `${(p.y / 500) * 100}%` }}
                className={cn(
                  "absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap border px-4 py-3 text-sm font-semibold transition-all duration-300",
                  i === active ? "border-copper bg-copper text-navy" : lit ? "border-teal-bright/60 bg-navy-deep text-navy-foreground" : "border-navy-foreground/15 bg-navy-deep text-navy-foreground/60 hover:text-navy-foreground",
                )}
              >
                {c.name}
              </button>
            );
          })}
        </div>

        <div className="min-w-0 lg:col-span-6">
          <div role="tablist" aria-label="Platform capabilities" onKeyDown={onKey} className="-mx-1 flex max-w-full gap-1 overflow-x-auto pb-2 md:flex-wrap">
            {capabilities.map((c, i) => (
              <button
                key={c.id}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`eco-tab-${c.id}`}
                aria-selected={i === active}
                aria-controls="eco-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className={cn(
                  "min-h-11 shrink-0 border-b-2 px-3 py-2 text-sm font-medium transition-colors",
                  i === active ? "border-copper text-navy-foreground" : "border-transparent text-navy-foreground/55 hover:text-navy-foreground",
                )}
              >
                <span className="mr-2 font-mono text-xs text-copper-bright">{c.index}</span>{" "}
                {c.name}
              </button>
            ))}
          </div>
          <div id="eco-panel" role="tabpanel" tabIndex={0} aria-labelledby={`eco-tab-${cap.id}`} key={cap.id} className="mt-10 animate-in fade-in slide-in-from-bottom-2 duration-500">
            <h3 className="text-h3 max-w-lg">{cap.headline}</h3>
            <dl className="mt-8 grid gap-6 border-t border-navy-foreground/15 pt-8">
              {[
                ["What it does", cap.does],
                ["The problem it addresses", cap.problem],
                ["Business value", cap.value],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-2 sm:grid-cols-[11rem_minmax(0,1fr)]">
                  <dt className="text-label text-navy-foreground/55">{k}</dt>
                  <dd className="leading-relaxed text-navy-foreground/90">{v}</dd>
                </div>
              ))}
            </dl>
            <Link to="/platform/$capability" params={{ capability: cap.id }} className="group mt-6 inline-flex min-h-11 items-center gap-3 font-semibold text-teal-bright">
              Explore {cap.name}
              <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
