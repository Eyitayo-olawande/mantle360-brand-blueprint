import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { industries } from "@/content/industries";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, Section } from "@/components/site/primitives";
import { Closing } from "@/components/home/Closing";

export const Route = createFileRoute("/solutions/")({
  head: () => ({
    meta: [
      { title: "Solutions by Industry — Mantle360" },
      { name: "description", content: "How organizations in financial services, healthcare, manufacturing, education, professional services and government apply Mantle360." },
      { property: "og:title", content: "Mantle360 Solutions by Industry" },
      { property: "og:description", content: "Built for organizations. Adaptable across industries." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SolutionsPage,
});

function SolutionsPage() {
  return (
    <>
      <PageHero eyebrow="Solutions" title={<>Built for organizations. <span className="text-muted-foreground">Adaptable across industries.</span></>} lead="Every organization depends on knowledge, people and accountability. How that plays out differs by sector. Explore potential applications of Mantle360 across six industries." />
      <Section tone="white">
        <ol className="grid gap-px bg-navy/15 md:grid-cols-2">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.slug} delay={i * 60} className="bg-card">
              <Link to="/solutions/$industry" params={{ industry: ind.slug }} className="group flex h-full flex-col justify-between gap-10 p-8 transition-colors hover:bg-navy hover:text-navy-foreground md:p-10">
                <span className="font-mono text-xs text-copper-ink group-hover:text-copper-bright">0{i + 1}</span>
                <span>
                  <span className="text-h3 block">{ind.name}</span>
                  <span className="mt-3 block opacity-70">{ind.summary}</span>
                </span>
                <ArrowRight aria-hidden className="size-5 text-primary transition-transform group-hover:translate-x-1 group-hover:text-teal-bright" />
              </Link>
            </Reveal>
          ))}
        </ol>
      </Section>
      <Closing />
    </>
  );
}
