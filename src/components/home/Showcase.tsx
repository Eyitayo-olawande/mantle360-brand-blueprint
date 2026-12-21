import { useRef, useState, type KeyboardEvent } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { Eyebrow, Section } from "@/components/site/primitives";
import { ProductVisual } from "@/components/product/ProductVisual";
import { cn } from "@/lib/utils";

export function Showcase() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cap = capabilities[active] ?? capabilities[0]!;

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
    <Section tone="ivory" labelledBy="showcase-title">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <Eyebrow>The product, in practice</Eyebrow>
          <h2 id="showcase-title" className="text-h2 mt-6 text-navy">See how knowledge becomes capability.</h2>
        </div>
        <p className="text-lead max-w-xl text-muted-foreground lg:col-span-5">
          Start with documented guidance. Connect it to learning, assess understanding, record accountability and review progress. Explore the actual product views behind that journey.
        </p>
      </div>

      <div className="mt-10 border-y border-navy/15 py-6">
        <p className="text-label text-muted-foreground">The journey</p>
        <ol aria-label="Knowledge-to-capability journey" className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
          {["Document knowledge", "Structure learning", "Assess understanding", "Record accountability", "Review progress"].map((stage, i, all) => (
            <li key={stage} className="flex items-center gap-3 text-sm font-semibold text-navy">
              {stage}
              {i < all.length - 1 ? <ArrowRight aria-hidden className="size-4 text-copper-ink" /> : null}
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-12 text-sm text-muted-foreground">Select a capability to see its product view.</p>
      <div
        role="tablist"
        aria-label="Explore product capabilities"
        onKeyDown={onKey}
        className="mt-3 grid grid-cols-2 border-l border-t border-navy/25 sm:grid-cols-3 lg:grid-cols-6"
      >
        {capabilities.map((c, i) => (
          <button
            key={c.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`product-tab-${c.id}`}
            aria-selected={i === active}
            aria-controls="product-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={cn(
              "min-h-20 border-b border-r border-navy/25 px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary",
              i === active ? "bg-navy text-navy-foreground" : "bg-transparent text-navy hover:bg-card",
            )}
          >
            <span className={cn("block font-mono text-xs", i === active ? "text-copper-bright" : "text-copper-ink")}>{c.index}</span>
            <span className="mt-2 block text-sm font-semibold">{c.name}</span>
          </button>
        ))}
      </div>

      <div
        id="product-panel"
        role="tabpanel"
        tabIndex={0}
        aria-labelledby={`product-tab-${cap.id}`}
        className="mt-10 grid min-w-0 gap-10 lg:grid-cols-12 lg:gap-12"
      >
        <div key={cap.id} className="min-w-0 animate-in fade-in slide-in-from-bottom-2 duration-500 lg:col-span-4">
          <p className="text-label text-copper-ink">{cap.index} · {cap.name}</p>
          <h3 className="text-h3 mt-4 text-navy">{cap.headline}</h3>
          <p className="mt-5 leading-relaxed text-muted-foreground">{cap.does}</p>
          <dl className="mt-8 border-t border-navy/15">
            {[
              ["How it works", cap.how],
              ["In the connected journey", cap.journey],
              ["Business value", cap.value],
            ].map(([term, detail]) => (
              <div key={term} className="border-b border-navy/15 py-5">
                <dt className="text-label text-muted-foreground">{term}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-foreground/85">{detail}</dd>
              </div>
            ))}
          </dl>
          <Link to="/platform/$capability" params={{ capability: cap.id }} className="group mt-4 inline-flex min-h-11 items-center gap-3 font-semibold text-primary">
            Explore {cap.name}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div key={`screen-${cap.id}`} className="order-first min-w-0 animate-in fade-in duration-700 lg:order-none lg:col-span-8 lg:self-start">
          <ProductVisual capability={cap.id} />
        </div>
      </div>
    </Section>
  );
}
