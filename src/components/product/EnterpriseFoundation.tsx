import { enterpriseConsiderations } from "@/content/enterprise";
import { CtaLink, Eyebrow, Section } from "@/components/site/primitives";

export function EnterpriseFoundation() {
  return (
    <Section tone="ivory" labelledBy="enterprise-title">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Eyebrow>Enterprise foundations</Eyebrow>
          <h2 id="enterprise-title" className="text-h2 mt-6 text-navy">Built around the way your organization works.</h2>
          <p className="mt-6 leading-relaxed text-muted-foreground">Evaluate the platform beyond its learning features: how organizations are configured, how access is governed, and how information reaches the people who need it.</p>
          <CtaLink to="/demo" variant="ghost" className="mt-8">Discuss your requirements</CtaLink>
        </div>
        <dl className="grid gap-x-10 lg:col-span-8 sm:grid-cols-2">
          {enterpriseConsiderations.map((item, i) => (
            <div key={item.title} className="border-t border-navy/15 py-6">
              <span className="font-mono text-xs text-copper-ink" aria-hidden>0{i + 1}</span>
              <dt className="mt-3 text-xl font-semibold tracking-tight text-navy">{item.title}</dt>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}