import { BarChart3, Building2, KeyRound, Plug, ShieldCheck, SlidersHorizontal, type LucideIcon } from "lucide-react";
import { enterpriseConsiderations } from "@/content/enterprise";
import { CtaLink, Eyebrow, Section } from "@/components/site/primitives";

const icons: Record<string, LucideIcon> = {
  "Multi-organization architecture": Building2,
  "Organizational configuration": SlidersHorizontal,
  "Access and governance": KeyRound,
  "Security review": ShieldCheck,
  "External integrations": Plug,
  "Reporting and scale": BarChart3,
};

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
          {enterpriseConsiderations.map((item) => {
            const Icon = icons[item.title];
            return (
              <div key={item.title} className="border-t border-navy/15 py-7">
                <dt className="flex items-start gap-3 text-xl font-semibold leading-snug tracking-tight text-navy">
                  {Icon ? <Icon aria-hidden strokeWidth={1.75} className="mt-1 size-5 shrink-0 text-primary" /> : null}
                  {item.title}
                </dt>
                <dd className="mt-3 text-sm leading-relaxed text-muted-foreground sm:pl-8">{item.body}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </Section>
  );
}