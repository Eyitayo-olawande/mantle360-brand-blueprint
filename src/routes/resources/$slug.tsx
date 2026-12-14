import { createFileRoute, Link, notFound, type ErrorComponentProps } from "@tanstack/react-router";
import { getResource } from "@/lib/cms";
import { Section } from "@/components/site/primitives";
import { Closing } from "@/components/home/Closing";

export const Route = createFileRoute("/resources/$slug")({
  loader: async ({ params }) => {
    const r = await getResource(params.slug);
    if (!r) throw notFound();
    return r;
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.title} | Mantle360` },
          { name: "description", content: loaderData.excerpt },
          { property: "og:title", content: loaderData.title },
          { property: "og:description", content: loaderData.excerpt },
          { property: "og:type", content: "article" },
          { name: "twitter:card", content: "summary_large_image" },
          ...(loaderData.placeholder ? [{ name: "robots", content: "noindex" }] : []),
        ]
      : [{ title: "Resource not found | Mantle360" }, { name: "robots", content: "noindex" }],
  }),
  component: ArticlePage,
  notFoundComponent: () => <Section><h1 className="text-h2 text-navy">Resource not found.</h1><Link to="/resources" className="mt-6 inline-block font-semibold text-primary">All resources →</Link></Section>,
  errorComponent: ({ error }: ErrorComponentProps) => <Section><p>{error instanceof Error ? error.message : "Something went wrong."}</p></Section>,
});

function ArticlePage() {
  const r = Route.useLoaderData();
  return (
    <>
      <article className="bg-background">
        <header className="container-site max-w-4xl pb-12 pt-16 md:pt-24">
          <Link to="/resources" className="text-label text-muted-foreground hover:text-navy">← Resources</Link>
          <p className="text-label mt-10 text-copper-ink">{r.format} · {r.category}</p>
          <h1 className="text-h1 mt-5 text-navy">{r.title}</h1>
          <p className="mt-6 text-sm text-muted-foreground">
            {new Date(r.publishedAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })} · {r.readingMinutes} min
          </p>
          {r.placeholder ? <p className="mt-6 border-l-2 border-copper bg-card px-4 py-3 text-sm">Placeholder content. This entry will be replaced when published content is added.</p> : null}
        </header>
        <div className="container-site max-w-4xl space-y-6 pb-24 text-lg leading-relaxed text-foreground/85">
          {r.body.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      </article>
      <Closing />
    </>
  );
}
