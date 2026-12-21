import { Link } from "@tanstack/react-router";
import { capabilities } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { company } from "@/content/company";
import { track } from "@/lib/analytics";
import { Logo, LogoMark } from "./Logo";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-navy-deep text-navy-foreground">
      <div className="container-site pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_2fr]">
          <div>
            <Logo tone="dark" className="mb-8 h-9 w-auto md:h-10" />
            <p className="text-h3 max-w-sm text-navy-foreground">{company.tagline}</p>
            <p className="mt-4 text-sm text-navy-foreground/60">{company.positioning}</p>
            <p className="mt-8 text-sm text-navy-foreground/75">
              Enterprise pricing: <Link to="/demo" className="text-teal-bright underline underline-offset-4">contact us for details</Link>.
            </p>
            <div className="mt-1 flex flex-wrap gap-x-6">
              <a href={`mailto:${company.demoEmail}`} onClick={() => track("contact_click", { method: "email", location: "footer" })} className="inline-flex min-h-11 items-center text-sm text-navy-foreground/75 hover:text-navy-foreground">{company.demoEmail}</a>
              {company.phone ? (
                <a href={company.phoneHref} onClick={() => track("contact_click", { method: "phone", location: "footer" })} className="inline-flex min-h-11 items-center text-sm text-navy-foreground/75 hover:text-navy-foreground">{company.phone}</a>
              ) : null}
            </div>
            {company.phone && company.phoneHours ? <p className="text-xs text-navy-foreground/55">Phone staffed {company.phoneHours}</p> : null}
            {company.legalName ? (
              <address className="mt-3 text-sm not-italic leading-relaxed text-navy-foreground/60">
                {company.name} is a product of {company.legalName}.
                {company.headquarters ? <><br />{company.headquarters}</> : null}
              </address>
            ) : null}
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-4">
            <FooterCol title="Platform">
              <FooterLink to="/platform">Overview</FooterLink>
              {capabilities.map((c) => (
                <li key={c.id}><Link to="/platform/$capability" params={{ capability: c.id }} className="inline-flex min-h-9 items-center text-navy-foreground/70 hover:text-navy-foreground">{c.name}</Link></li>
              ))}
            </FooterCol>
            <FooterCol title="Solutions">
              <FooterLink to="/solutions">All industries</FooterLink>
              {industries.map((i) => (
                <li key={i.slug}><Link to="/solutions/$industry" params={{ industry: i.slug }} className="inline-flex min-h-9 items-center text-navy-foreground/70 hover:text-navy-foreground">{i.name}</Link></li>
              ))}
            </FooterCol>
            <FooterCol title="Company">
              <FooterLink to="/about">About</FooterLink>
              <FooterLink to="/resources">Resources</FooterLink>
              <FooterLink to="/readiness">Readiness assessment</FooterLink>
              <FooterLink to="/demo">Request a demonstration</FooterLink>
            </FooterCol>
            <FooterCol title="Legal">
              <FooterLink to="/privacy">Privacy Policy</FooterLink>
              <FooterLink to="/terms">Terms of Use</FooterLink>
            </FooterCol>
          </div>
        </div>
        <div aria-hidden className="mt-20 flex items-end gap-4 overflow-hidden [container-type:inline-size] text-navy-foreground/[0.07]">
          <span className="select-none whitespace-nowrap text-[18.5cqw] font-bold leading-[0.8] tracking-[-0.06em]">MANTLE360</span>
        </div>
        <div className="mt-8 flex flex-col gap-3 border-t border-navy-foreground/10 pt-6 text-xs text-navy-foreground/55 sm:flex-row sm:items-center sm:justify-between">
          <span className="flex items-center gap-2"><LogoMark tone="dark" className="h-5 w-auto" /> © {new Date().getFullYear()} {company.legalName ?? company.name}. All rights reserved.</span>
          <span>{company.category}</span>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-label text-copper-bright">{title}</p>
      <ul className="mt-4 space-y-0 text-sm">{children}</ul>
    </div>
  );
}

function FooterLink({ to, children }: { to: "/platform" | "/solutions" | "/about" | "/resources" | "/readiness" | "/demo" | "/privacy" | "/terms"; children: React.ReactNode }) {
  return (
    <li>
      <Link to={to} className="inline-flex min-h-9 items-center text-navy-foreground/70 hover:text-navy-foreground">{children}</Link>
    </li>
  );
}
