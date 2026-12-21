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
            <em className="font-medium italic text-copper">remember.</em>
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
        <ul aria-label="What Mantle360 helps you do" className="grid grid-cols-2 gap-x-8 gap-y-6 border-t border-border py-8 md:grid-cols-4">
          {["Preserve knowledge", "Develop people", "Strengthen accountability", "Understand performance"].map((s) => (
            <li key={s}>
              <span aria-hidden className="block h-0.5 w-6 bg-copper" />
              <span className="mt-3 block font-semibold tracking-tight text-navy">{s}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
