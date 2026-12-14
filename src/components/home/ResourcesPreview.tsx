import { Link } from "@tanstack/react-router";
import type { Resource } from "@/lib/cms";
import { CtaLink, Eyebrow, Section } from "@/components/site/primitives";

export function ResourcesPreview({ items }: { items: Resource[] }) {
  const [featured, ...rest] = items;
  return (
    <Section tone="ivory" labelledBy="res-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <Eyebrow>Insights and resources</Eyebrow>
          <h2 id="res-title" className="text-h2 mt-6 text-navy">Thinking on knowledge, people and performance.</h2>
          <p className="mt-5 max-w-xl leading-relaxed text-muted-foreground">Practical perspectives on preserving institutional memory, making learning deliberate and turning policy distribution into accountability.</p>
        </div>
        <CtaLink to="/resources" variant="ghost">All resources</CtaLink>
      </div>
      <div className="mt-14 grid gap-px bg-navy/15 lg:grid-cols-12">
        {featured ? (
          <Link to="/resources/$slug" params={{ slug: featured.slug }} className="group relative flex min-h-[26rem] flex-col justify-between overflow-hidden bg-navy p-8 text-navy-foreground md:p-12 lg:col-span-7">
            <svg aria-hidden viewBox="0 0 400 400" className="absolute -right-24 -top-24 size-[28rem] text-navy-foreground/[0.07] transition-transform duration-1000 group-hover:rotate-12">
              {[60, 110, 160, 190].map((r) => <circle key={r} cx="200" cy="200" r={r} fill="none" stroke="currentColor" />)}
            </svg>
            <p className="text-label relative text-copper-bright">{featured.format} · {featured.category}</p>
            <div className="relative">
              <p className="text-h2 max-w-xl">{featured.title}</p>
              <p className="mt-4 max-w-md text-navy-foreground/70">{featured.excerpt}</p>
              <p className="mt-8 text-sm font-semibold text-teal-bright">Read · {featured.readingMinutes} min →</p>
            </div>
          </Link>
        ) : null}
        <div className="grid gap-px lg:col-span-5">
          {rest.slice(0, 3).map((r) => (
            <Link key={r.slug} to="/resources/$slug" params={{ slug: r.slug }} className="group flex flex-col justify-between bg-background p-7 transition-colors hover:bg-card">
              <p className="text-label text-muted-foreground"><span className="text-copper-ink">{r.format}</span> · {r.category}</p>
              <p className="mt-6 text-xl font-semibold leading-snug tracking-tight text-navy group-hover:text-primary">{r.title}</p>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
