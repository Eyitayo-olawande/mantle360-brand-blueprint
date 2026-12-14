import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { capabilities } from "@/content/capabilities";
import { PageHero } from "@/components/site/PageHero";
import { CtaLink, Eyebrow, Reveal, Section } from "@/components/site/primitives";
import { Ecosystem } from "@/components/home/Ecosystem";
import { Closing } from "@/components/home/Closing";
import { EnterpriseFoundation } from "@/components/product/EnterpriseFoundation";

export const Route = createFileRoute("/platform/")({
  head: () => ({
    meta: [
      { title: "The Mantle360 Platform — Knowledge, Learning, Assessment, Compliance, People, Insights" },
      { name: "description", content: "One connected platform for organizational knowledge management, corporate learning, assessment, policy acknowledgement, capability development and insights." },
      { property: "og:title", content: "The Mantle360 Platform" },
      { property: "og:description", content: "One connected platform. Six organizational capabilities." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlatformPage,
});

function PlatformPage() {
  return (
    <>
      <PageHero
        eyebrow="The platform"
        title={<>Beyond an LMS or document library. <span className="text-muted-foreground">One connected organizational platform.</span></>}
        lead="An LMS organizes courses. A document library stores information. Mantle360 connects knowledge, learning, assessment, policy accountability, people and insights—so leaders can see development and readiness together."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <CtaLink to="/demo">Book a Demonstration</CtaLink>
          <CtaLink to="/readiness" variant="outline">Assess your readiness</CtaLink>
        </div>
      </PageHero>
      <Section tone="white">
        <Eyebrow>Six capabilities</Eyebrow>
        <ol className="mt-10 border-t border-navy/15">
          {capabilities.map((c, i) => (
            <Reveal as="li" key={c.id} delay={i * 60} className="border-b border-navy/15">
              <Link to="/platform/$capability" params={{ capability: c.id }} className="group grid gap-4 py-8 md:grid-cols-[5rem_14rem_minmax(0,1fr)_auto] md:items-baseline">
                <span className="font-mono text-copper-ink">{c.index}</span>
                <span className="text-h3 text-navy group-hover:text-primary">{c.name}</span>
                <span className="text-muted-foreground">{c.does}</span>
                <ArrowRight aria-hidden className="hidden size-5 text-primary transition-transform group-hover:translate-x-1 md:block" />
              </Link>
            </Reveal>
          ))}
        </ol>
        <p className="mt-10 text-sm text-muted-foreground">Enterprise pricing — <Link to="/demo" className="font-semibold text-primary underline underline-offset-4">contact us for details</Link>.</p>
      </Section>
      <Ecosystem />
      <EnterpriseFoundation />
      <Closing />
    </>
  );
}
