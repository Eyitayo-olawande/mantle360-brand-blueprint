import { ExternalLink } from "lucide-react";
import type { CapabilityId } from "@/content/capabilities";
import { LogoMark } from "@/components/site/Logo";
import { cn } from "@/lib/utils";
// Screenshots are served from public/images/product, so the site does not depend on Lovable's asset host.
const screenshot = (name: string) => `/images/product/${name}.webp`;

const screens: Record<CapabilityId, { src: string; title: string; alt: string; width: number; height: number }> = {
  knowledge: {
    src: screenshot("mantle360-admin-dashboard-full"),
    title: "Administrator dashboard",
    alt: "Mantle360 administrator dashboard showing library resources, learning paths, assignments and the organizational learning journey.",
    width: 1265,
    height: 800,
  },
  learning: {
    src: screenshot("mantle360-learning"),
    title: "Learning paths",
    alt: "Mantle360 learning paths organized by department, with controls for creating a new organization-wide or departmental path.",
    width: 1617,
    height: 973,
  },
  assessment: {
    src: screenshot("mantle360-assessment"),
    title: "Aptitude tests",
    alt: "Mantle360 aptitude test administration showing question counts, assignments, pass marks, durations and links to results.",
    width: 1645,
    height: 956,
  },
  compliance: {
    src: screenshot("mantle360-compliance"),
    title: "Knowledge requirements",
    alt: "Mantle360 required-reading rules for a published library item, targeted by department, role level and unit.",
    width: 1652,
    height: 952,
  },
  people: {
    src: screenshot("mantle360-people"),
    title: "Training nominations",
    alt: "Mantle360 training nominations showing pending requests, review actions and approved development nominations.",
    width: 1652,
    height: 952,
  },
  insights: {
    src: screenshot("mantle360-insights"),
    title: "Reports and insights",
    alt: "Mantle360 reports and insights showing organization-wide learning, compliance and assessment measures with six report areas.",
    width: 1633,
    height: 963,
  },
};

export function ProductVisual({ capability, eager = false, className }: { capability: CapabilityId; eager?: boolean; className?: string }) {
  const screen = screens[capability];
  return (
    <figure className={cn("min-w-0", className)}>
      <div className="overflow-hidden border border-navy/20 bg-card shadow-[0_32px_70px_-38px_color-mix(in_oklab,var(--navy)_50%,transparent)]">
        <div className="flex items-center gap-3 border-b border-border bg-navy px-4 py-2.5 text-navy-foreground">
          <LogoMark tone="dark" className="h-4 w-auto shrink-0" />
          <span className="truncate text-xs font-semibold tracking-tight">Mantle360 · {screen.title}</span>
          <span className="text-label ml-auto hidden text-[0.625rem] text-navy-foreground/60 sm:inline">Actual product</span>
        </div>
        <a
          href={screen.src}
          target="_blank"
          rel="noreferrer"
          aria-label={`Open the full-size ${screen.title} screenshot`}
          className="block bg-mist focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-primary"
        >
          <img
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            loading={eager ? "eager" : "lazy"}
            fetchPriority={eager ? "high" : "auto"}
            decoding="async"
            className="h-auto w-full"
          />
        </a>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs leading-relaxed text-muted-foreground">
        <span>Actual Mantle360 interface · organization-specific configuration</span>
        <a href={screen.src} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-primary hover:underline">
          Full-size screen <ExternalLink aria-hidden className="size-3.5" />
        </a>
      </figcaption>
    </figure>
  );
}
