import { CtaLink } from "@/components/site/primitives";
import { HeroLattice } from "./HeroLattice";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden bg-background">
      <div className="container-site grid items-center gap-12 pb-20 pt-4 md:pt-4 lg:grid-cols-12 lg:gap-6 lg:pb-32">
        <div className="lg:col-span-7">
          <p className="text-label flex items-center gap-3 text-muted-foreground">
            <span className="inline-block size-1.5 bg-copper" aria-hidden />
            Organizational Knowledge &amp; Capability Platform
          </p>
          <h1 id="hero-title" className="text-display mt-8 text-navy">
            Your organization knows more than its systems can{" "}
            <em className="font-medium italic text-copper-ink">remember.</em>
          </h1>
          <p className="text-lead mt-8 max-w-[38rem] text-muted-foreground">
            Mantle360 connects knowledge, learning, assessment, policy accountability, people and insights in one configurable platform, not just a place to deliver courses.
          </p>
          <p className="mt-4 max-w-[38rem] text-muted-foreground">Connect the knowledge, people and capabilities that move your organization forward.</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <CtaLink to="/demo">Book a Demonstration</CtaLink>
            <CtaLink to="/platform" variant="outline">Explore the Platform</CtaLink>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[34rem] lg:col-span-5 lg:max-w-none">
          <HeroLattice />
        </div>
      </div>
      <div className="container-site">
        <div className="grid grid-cols-2 border-t border-border py-6 text-sm text-muted-foreground md:grid-cols-4">
          {["Preserve knowledge", "Develop people", "Strengthen accountability", "Understand performance"].map((s, i) => (
            <p key={s} className="flex items-baseline gap-3 py-2">
              <span className="text-label text-copper-ink">0{i + 1}</span>
              {s}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
