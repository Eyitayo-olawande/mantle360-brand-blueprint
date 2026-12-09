import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { industries } from "@/content/industries";
import { Eyebrow, Section } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export function Industries() {
  const [active, setActive] = useState(0);
  const ind = industries[active] ?? industries[0]!;
  return (
    <Section tone="white" labelledBy="ind-title">
      <div className="max-w-4xl">
        <Eyebrow>Potential industry applications</Eyebrow>
        <h2 id="ind-title" className="text-h2 mt-6 text-navy">Built for organizations. <span className="text-muted-foreground">Adaptable across industries.</span></h2>
        <p className="text-lead mt-6 max-w-2xl text-muted-foreground">One configurable, multi-tenant platform for different structures, policies and development needs. Explore how its capabilities may apply in your sector.</p>
      </div>
      <div className="mt-16 grid gap-10 lg:grid-cols-12">
        <ul className="border-t border-navy/15 lg:col-span-7">
          {industries.map((i, idx) => (
            <li key={i.slug} className="border-b border-navy/15">
              <button
                type="button"
                aria-expanded={active === idx}
                aria-controls="industry-panel"
                onMouseEnter={() => setActive(idx)}
                onFocus={() => setActive(idx)}
                onClick={() => setActive(idx)}
                className="group grid w-full grid-cols-[2.5rem_minmax(0,1fr)_auto] items-center gap-4 py-5 text-left"
              >
                <span className="font-mono text-xs text-copper-ink">0{idx + 1}</span>
                <span className={cn("text-[clamp(1.25rem,2.4vw,2rem)] font-semibold tracking-tight transition-all duration-300", active === idx ? "translate-x-2 text-navy" : "text-navy/45")}>{i.name}</span>
                <ArrowRight aria-hidden className={cn("size-5 transition-all", active === idx ? "text-primary opacity-100" : "opacity-0")} />
              </button>
            </li>
          ))}
        </ul>
        <div id="industry-panel" aria-live="polite" className="lg:col-span-5">
          <div key={ind.slug} className="bg-navy p-8 text-navy-foreground animate-in fade-in slide-in-from-right-3 duration-500 lg:sticky lg:top-28 md:p-10">
            <p className="text-label text-copper-bright">Potential applications</p>
            <p className="text-h3 mt-4">{ind.summary}</p>
            <ul className="mt-8 space-y-5">
              {ind.useCases.map((u) => (
                <li key={u.title} className="border-t border-navy-foreground/15 pt-5">
                  <p className="font-semibold">{u.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-navy-foreground/70">{u.body}</p>
                </li>
              ))}
            </ul>
            <Link to="/solutions/$industry" params={{ industry: ind.slug }} className="mt-8 inline-flex items-center gap-2 font-semibold text-teal-bright">
              Explore {ind.name.toLowerCase()} <ArrowRight aria-hidden className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
