import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { capabilities, getCapability } from "@/content/capabilities";
import { PageHero } from "@/components/site/PageHero";
import { CtaLink, Eyebrow, Reveal, Section } from "@/components/site/primitives";
import { Closing } from "@/components/home/Closing";
import { ProductVisual } from "@/components/product/ProductVisual";

export const Route = createFileRoute("/platform/$capability")({
  loader: ({ params }) => {
    const cap = getCapability(params.capability);
    if (!cap) throw notFound();
    return cap;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: loaderData.seoTitle },
          { name: "description", content: loaderData.seoDescription },
          { property: "og:title", content: loaderData.seoTitle },
          { property: "og:description", content: loaderData.seoDescription },
          { property: "og:type", content: "website" },
          { name: "twitter:card", content: "summary_large_image" },
        ]
      : [{ title: "Capability not found | Mantle360" }, { name: "robots", content: "noindex" }],
  }),
  component: CapabilityPage,
  notFoundComponent: () => (
    <Section><h1 className="text-h2 text-navy">That capability doesn't exist.</h1><Link to="/platform" className="mt-6 inline-block font-semibold text-primary">View the platform →</Link></Section>
  ),
  errorComponent: ({ error }: ErrorComponentProps) => <Section><p>{error instanceof Error ? error.message : "Something went wrong."}</p></Section>,
});

function CapabilityPage() {
  const cap = Route.useLoaderData();
  const related = capabilities.filter((c) => cap.connects.includes(c.id));
  return (
    <>
      <PageHero eyebrow={cap.name} index={cap.index} title={cap.headline} lead={cap.does} aside={<div className="lg:pt-10"><ProductVisual capability={cap.id} eager /></div>}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink to="/demo">Book a Demonstration</CtaLink>
          <CtaLink to="/platform" variant="outline">The whole platform</CtaLink>
        </div>
      </PageHero>
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-3">
          <div><Eyebrow>The problem</Eyebrow><p className="mt-5 text-xl font-semibold leading-relaxed tracking-tight text-navy">{cap.problem}</p></div>
          <div><Eyebrow>How it works</Eyebrow><p className="mt-5 text-xl font-semibold leading-relaxed tracking-tight text-navy">{cap.how}</p></div>
          <div className="border-l-2 border-primary pl-8"><Eyebrow>The value</Eyebrow><p className="mt-5 text-xl font-semibold leading-relaxed tracking-tight text-navy">{cap.value}</p></div>
        </div>
      </Section>
      <Section tone="ivory">
        <Eyebrow>What's included</Eyebrow>
        <div className="mt-10 grid gap-px bg-navy/15 sm:grid-cols-2">
          {cap.features.map((f, i) => (
            <Reveal key={f.title} delay={i * 80} className="bg-background p-8">
              <p className="font-mono text-xs text-copper-ink">0{i + 1}</p>
              <p className="mt-4 text-xl font-semibold tracking-tight text-navy">{f.title}</p>
              <p className="mt-2 leading-relaxed text-muted-foreground">{f.body}</p>
            </Reveal>
          ))}
        </div>
      </Section>
      <Section tone="mist">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <Eyebrow>Use cases</Eyebrow>
            <ul className="mt-8 border-t border-navy/15">
              {cap.useCases.map((u) => <li key={u} className="border-b border-navy/15 py-5 text-xl font-semibold tracking-tight text-navy">{u}</li>)}
            </ul>
          </div>
          <div>
            <Eyebrow>Connected to</Eyebrow>
            <ul className="mt-8 space-y-3">
              {related.map((r) => (
                <li key={r.id}>
                  <Link to="/platform/$capability" params={{ capability: r.id }} className="group flex items-baseline gap-4 bg-card p-5 transition-colors hover:bg-navy hover:text-navy-foreground">
                    <span className="font-mono text-xs text-copper-ink group-hover:text-copper-bright">{r.index}</span>
                    <span><span className="block font-semibold">{r.name}</span><span className="text-sm opacity-70">{r.short}</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>
      <Closing />
    </>
  );
}
