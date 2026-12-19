import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/site/Logo";

export function UIFrame({ children, title, className }: { children: ReactNode; title: string; className?: string }) {
  return (
    <figure className={cn("relative", className)}>
      <div className="overflow-hidden border border-navy/15 bg-card shadow-[0_40px_80px_-40px_color-mix(in_oklab,var(--navy)_45%,transparent)]">
        <div className="flex items-center gap-3 border-b border-border bg-navy px-4 py-2.5 text-navy-foreground">
          <LogoMark tone="dark" className="h-4 w-auto" />
          <span className="text-xs font-semibold tracking-tight">{title}</span>
          <span className="ml-auto flex gap-1.5" aria-hidden>
            <span className="size-2 rounded-full bg-navy-foreground/25" />
            <span className="size-2 rounded-full bg-navy-foreground/25" />
          </span>
        </div>
        <div className="text-[13px] text-foreground">{children}</div>
      </div>
      <figcaption className="text-label mt-3 text-muted-foreground">Representative interface · illustrative content</figcaption>
    </figure>
  );
}

export function Bar({ value, tone = "teal" }: { value: number; tone?: "teal" | "copper" | "navy" }) {
  const c = tone === "teal" ? "bg-teal" : tone === "copper" ? "bg-copper" : "bg-navy";
  return (
    <div className="h-1.5 w-full bg-mist">
      <div className={cn("h-full", c)} style={{ width: `${value}%` }} />
    </div>
  );
}
