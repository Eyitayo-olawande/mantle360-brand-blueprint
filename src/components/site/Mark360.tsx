import { cn } from "@/lib/utils";

/** The 360 mark: an open arc with six capability nodes. */
export function Mark360({ className, title }: { className?: string; title?: string }) {
  const nodes = [0, 60, 120, 180, 240, 300].map((deg) => {
    const r = ((deg - 90) * Math.PI) / 180;
    return { x: 16 + 11 * Math.cos(r), y: 16 + 11 * Math.sin(r), deg };
  });
  return (
    <svg viewBox="0 0 32 32" className={cn("size-8", className)} role={title ? "img" : undefined} aria-hidden={title ? undefined : true}>
      {title ? <title>{title}</title> : null}
      <path d="M 16 5 A 11 11 0 1 1 6.47 10.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {nodes.map((n) => (
        <circle key={n.deg} cx={n.x} cy={n.y} r={n.deg === 0 ? 2.4 : 1.6} className={n.deg === 0 ? "fill-copper" : "fill-current"} />
      ))}
      <circle cx="16" cy="16" r="2.2" className="fill-current" />
    </svg>
  );
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <Mark360 />
      <span className="text-[1.15rem] font-bold tracking-[-0.03em]">
        MANTLE<span className="font-medium opacity-70">360</span>
      </span>
    </span>
  );
}
