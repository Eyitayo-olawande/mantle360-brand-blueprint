import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { z } from "zod";
import { resourcesQuery } from "@/lib/cms";
import { PageHero } from "@/components/site/PageHero";
import { Section } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const formats = ["All", "Article", "Guide", "Insight", "Video", "Product update"];

export const Route = createFileRoute("/resources/")({
  validateSearch: z.object({ format: z.string().optional() }),
  head: () => ({
    meta: [
      { title: "Resources — Insights on Knowledge, Learning & Performance | Mantle360" },
      { name: "description", content: "Articles, guides, insights and videos on institutional knowledge management, employee onboarding, policy acknowledgement and capability development." },
      { property: "og:title", content: "Mantle360 Resources" },
      { property: "og:description", content: "Thinking on knowledge, people and performance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(resourcesQuery),
  component: ResourcesPage,
});

function ResourcesPage() {
  const { data } = useSuspenseQuery(resourcesQuery);
  const { format } = Route.useSearch();
  const active = format && formats.includes(format) ? format : "All";
  const items = active === "All" ? data : data.filter((r) => r.format === active);
  return (
    <>
      <PageHero eyebrow="Resources" title="Thinking on knowledge, people and performance." lead="Practical perspectives on institutional knowledge, organizational learning, employee capability and policy accountability." />
      <Section tone="white">
        <nav aria-label="Filter by format" className="flex flex-wrap gap-2">
          {formats.map((f) => (
            <Link key={f} to="/resources" search={f === "All" ? {} : { format: f }} className={cn("border px-4 py-2 text-sm font-medium transition-colors", active === f ? "border-navy bg-navy text-navy-foreground" : "border-border hover:border-navy")}>
              {f}
            </Link>
          ))}
        </nav>
        {items.length === 0 ? (
          <p className="mt-16 text-muted-foreground">Nothing published in this format yet.</p>
        ) : (
          <ul className="mt-12 border-t border-navy/15">
            {items.map((r) => (
              <li key={r.slug} className="border-b border-navy/15">
                <Link to="/resources/$slug" params={{ slug: r.slug }} className="group grid gap-3 py-8 md:grid-cols-[10rem_minmax(0,1fr)_8rem] md:items-baseline">
                  <span className="text-label text-copper-ink">{r.format}</span>
                  <span>
                    <span className="text-h3 block text-navy group-hover:text-primary">{r.title}</span>
                    <span className="mt-2 block text-muted-foreground">{r.excerpt}</span>
                  </span>
                  <span className="text-sm text-muted-foreground md:text-right">{r.readingMinutes} min</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Section>
    </>
  );
}
