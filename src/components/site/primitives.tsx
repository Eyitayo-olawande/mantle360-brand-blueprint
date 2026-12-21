import { Link, type LinkProps } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "ivory" | "white" | "mist" | "navy";
const toneClass: Record<Tone, string> = {
  ivory: "bg-background text-foreground",
  white: "bg-card text-foreground",
  mist: "bg-mist text-foreground",
  navy: "bg-navy text-navy-foreground",
};

export function Section({
  tone = "ivory",
  className,
  children,
  id,
  labelledBy,
}: {
  tone?: Tone;
  className?: string;
  children: ReactNode;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section id={id} aria-labelledby={labelledBy} data-tone={tone} className={cn("section-y relative", toneClass[tone], className)}>
      <div className="container-site">{children}</div>
    </section>
  );
}

export function Eyebrow({ children, index, className }: { children: ReactNode; index?: string; className?: string }) {
  return (
    <p className={cn("text-label flex items-center gap-3 text-muted-foreground [[data-tone=navy]_&]:text-navy-foreground/70", className)}>
      {index ? <span className="text-copper-ink">{index}</span> : null}
      <span aria-hidden className="h-px w-8 bg-current opacity-40" />
      <span>{children}</span>
    </p>
  );
}

type Variant = "primary" | "outline" | "ghost" | "light";
const variantClass: Record<Variant, string> = {
  primary: "bg-primary text-primary-foreground hover:bg-navy",
  outline: "border border-navy/25 text-foreground hover:border-navy hover:bg-navy hover:text-navy-foreground",
  ghost: "px-0 text-primary underline-offset-8 hover:underline",
  light: "border border-navy-foreground/30 text-navy-foreground hover:bg-navy-foreground hover:text-navy",
};

export function CtaLink({
  variant = "primary",
  className,
  children,
  onClick,
  ...props
}: LinkProps & { variant?: Variant; className?: string; children: ReactNode; onClick?: () => void }) {
  return (
    <Link
      {...props}
      onClick={onClick}
      className={cn(
        "group inline-flex min-h-12 items-center gap-3 px-6 text-[0.95rem] font-semibold tracking-tight transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary",
        variantClass[variant],
        variant === "ghost" && "min-h-11",
        className,
      )}
    >
      {children}
      <ArrowRight aria-hidden className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/** Fades content in once when it scrolls into view. */
export function Reveal({ children, className, delay = 0, as: Tag = "div" }: { children: ReactNode; className?: string; delay?: number; as?: "div" | "li" }) {
  const ref = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref as never} className={cn("reveal", className)} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}
