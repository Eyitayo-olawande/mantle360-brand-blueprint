import { Link } from "@tanstack/react-router";
import { r2 } from "@/lib/utils";
import { CtaLink } from "@/components/site/primitives";
import { LogoMark } from "@/components/site/Logo";
import { company } from "@/content/company";

export function ReadinessTeaser() {
  return (
    <section aria-label="Readiness self-assessment" className="border-y border-border bg-card">
      <Link to="/readiness" className="container-site group grid items-center gap-4 py-8 md:grid-cols-[auto_minmax(0,1fr)_auto] md:gap-8">
        <LogoMark tone="light" className="h-10 w-auto" />
        <p className="text-xl font-semibold tracking-tight text-navy md:text-2xl">
          How connected is your organization's knowledge? <span className="text-muted-foreground">Take the 5-minute self-assessment.</span>
        </p>
        <span className="font-semibold text-primary transition-transform group-hover:translate-x-1">Start →</span>
      </Link>
    </section>
  );
}

export function Closing() {
  return (
    <section aria-labelledby="close-title" className="section-y relative overflow-hidden bg-navy text-navy-foreground">
      <svg aria-hidden viewBox="0 0 800 800" className="absolute -right-40 top-1/2 size-[56rem] -translate-y-1/2 text-navy-foreground/[0.08]">
        <circle cx="400" cy="400" r="320" fill="none" stroke="currentColor" />
        <circle cx="400" cy="400" r="200" fill="none" stroke="currentColor" />
        {[0, 60, 120, 180, 240, 300].map((d) => {
          const a = ((d - 90) * Math.PI) / 180;
          return (
            <g key={d}>
              <line x1="400" y1="400" x2={r2(400 + 320 * Math.cos(a))} y2={r2(400 + 320 * Math.sin(a))} stroke="currentColor" />
              <circle cx={r2(400 + 320 * Math.cos(a))} cy={r2(400 + 320 * Math.sin(a))} r="8" fill="currentColor" />
            </g>
          );
        })}
      </svg>
      <div className="container-site relative">
        <h2 id="close-title" className="text-h1 max-w-4xl">
          What could your organization achieve if its knowledge <span className="text-copper-bright">worked together?</span>
        </h2>
        <p className="text-lead mt-8 max-w-2xl text-navy-foreground/75">Bring your knowledge, development and accountability priorities. See the connected product, explore your organizational configuration, and discuss access, integrations and enterprise pricing.</p>
        <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-center">
          <CtaLink to="/demo">Book a Demonstration</CtaLink>
          <CtaLink to="/platform" variant="light">Explore the Platform</CtaLink>
          <a href={`mailto:${company.demoEmail}`} className="inline-flex min-h-12 items-center px-2 font-semibold text-teal-bright underline-offset-4 hover:underline">Discuss Your Organization</a>
        </div>
      </div>
    </section>
  );
}
