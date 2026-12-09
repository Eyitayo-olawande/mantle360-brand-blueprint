import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { getIndustry } from "@/content/industries";
import { getCapability } from "@/content/capabilities";
import { PageHero } from "@/components/site/PageHero";
import { CtaLink, Eyebrow, Reveal, Section } from "@/components/site/primitives";
import { Closing } from "@/components/home/Closing";

export const Route = createFileRoute("/solutions/$industry")({
  loader: ({ params }) => {
    const ind = getIndustry(params.industry);
    if (!ind) throw notFound();
    return ind;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `Mantle360 for ${loaderData.name}` },
          { name: "description", content: loaderData.summary },
          { property: "og:title", content: `Mantle360 for ${loaderData.name}` },
          { property: "og:description", content: loaderData.summary },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Industry not found — Mantle360" }, { name: "robots", content: "noindex" }],
  }),
  component: IndustryPage,
  notFoundComponent: () => <Section><h1 className="text-h2 text-navy">Industry not found.</h1><Link to="/solutions" className="mt-6 inline-block font-semibold text-primary">All industries →</Link></Section>,
  errorComponent: ({ error }: ErrorComponentProps) => <Section><p>{error instanceof Error ? error.message : "Something went wrong."}</p></Section>,
});

function IndustryPage() {
  const ind = Route.useLoaderData();
  const caps = ind.capabilities.map(getCapability).filter((c) => c !== undefined);
  return (
    <>
      <PageHero eyebrow="Solutions" title={ind.name} lead={ind.summary}>
        <CtaLink to="/demo">Discuss your organization</CtaLink>
      </PageHero>
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><Eyebrow>The context</Eyebrow></div>
          <p className="text-h3 text-navy lg:col-span-8">{ind.context}</p>
        </div>
      </Section>
      <Section tone="ivory">
        <Eyebrow>Potential applications</Eyebrow>
        <ol className="mt-10 grid gap-px bg-navy/15 md:grid-cols-3">
          {ind.useCases.map((u, i) => (
            <Reveal as="li" key={u.title} delay={i * 80} className="bg-background p-8">
              <p className="font-mono text-xs text-copper-ink">0{i + 1}</p>
              <p className="mt-6 text-xl font-semibold tracking-tight text-navy">{u.title}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{u.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>
      <Section tone="mist">
        <Eyebrow>Most relevant capabilities</Eyebrow>
        <ul className="mt-8 border-t border-navy/15">
          {caps.map((c) => (
            <li key={c.id} className="border-b border-navy/15">
              <Link to="/platform/$capability" params={{ capability: c.id }} className="group grid gap-2 py-6 md:grid-cols-[4rem_12rem_minmax(0,1fr)] md:items-baseline">
                <span className="font-mono text-xs text-copper-ink">{c.index}</span>
                <span className="text-xl font-semibold text-navy group-hover:text-primary">{c.name}</span>
                <span className="text-muted-foreground">{c.short}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Closing />
    </>
  );
}
