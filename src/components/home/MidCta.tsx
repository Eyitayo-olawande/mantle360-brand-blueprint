import { CtaLink } from "@/components/site/primitives";
import { track } from "@/lib/analytics";

// A slim call to action between long sections, so a visitor who is ready does not have to scroll
// back to the header or on to the closing section.
export function MidCta({ id, title, body, secondary }: { id: string; title: string; body: string; secondary?: { to: "/readiness" | "/platform"; label: string } }) {
  return (
    <section aria-labelledby={`${id}-title`} className="border-y border-border bg-card">
      <div className="container-site grid items-center gap-6 py-10 md:grid-cols-[minmax(0,1fr)_auto] md:gap-10 md:py-12">
        <div>
          <h2 id={`${id}-title`} className="text-xl font-semibold tracking-tight text-navy md:text-2xl">{title}</h2>
          <p className="mt-2 max-w-2xl text-muted-foreground">{body}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <CtaLink to="/demo" onClick={() => track("cta_click", { location: id, label: "Book a Demonstration" })}>Book a Demonstration</CtaLink>
          {secondary ? (
            <CtaLink to={secondary.to} variant="outline" onClick={() => track("cta_click", { location: id, label: secondary.label })}>{secondary.label}</CtaLink>
          ) : null}
        </div>
      </div>
    </section>
  );
}
