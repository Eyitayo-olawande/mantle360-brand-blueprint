import { useEffect, useRef, useState } from "react";
import { r2 } from "@/lib/utils";

// Deterministic layout: scattered start positions and the resolved structure.
const C = 300;
const ring = [0, 60, 120, 180, 240, 300].map((d) => {
  const r = ((d - 90) * Math.PI) / 180;
  return { x: r2(C + 210 * Math.cos(r)), y: r2(C + 210 * Math.sin(r)) };
});
const inner = [30, 90, 150, 210, 270, 330].map((d) => {
  const r = ((d - 90) * Math.PI) / 180;
  return { x: r2(C + 118 * Math.cos(r)), y: r2(C + 118 * Math.sin(r)) };
});
const nodes = [...ring, ...inner, { x: C, y: C }];
const scatter = [
  [70, 90], [540, 60], [580, 300], [520, 560], [120, 520], [30, 280],
  [230, 120], [430, 180], [470, 420], [300, 500], [150, 360], [190, 230], [360, 330],
];
const labels = ["Knowledge", "Learning", "Assessment", "Compliance", "People", "Insights"];

const edges: [number, number][] = [];
for (let i = 0; i < 6; i++) {
  edges.push([i, 6 + i], [i, 6 + ((i + 5) % 6)], [6 + i, 12]);
}

export function HeroLattice() {
  const [assembled, setAssembled] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setAssembled(true), 250);
    const el = wrap.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMove = (e: PointerEvent) => {
      if (!el || reduce) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
      el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div ref={wrap} className="relative aspect-square w-full" aria-hidden>
      <svg viewBox="0 0 600 600" className="h-full w-full overflow-visible">
        {/* strata guides */}
        {[120, 220, 380, 480].map((y) => (
          <line key={y} x1="-40" x2="640" y1={y} y2={y} className="stroke-navy/[0.06]" strokeWidth="1" />
        ))}
        <g style={{ transform: "translate(calc(var(--px, 0) * -14px), calc(var(--py, 0) * -14px))", transition: "transform 0.6s var(--ease-out-expo)" }}>
          <circle
            cx={C}
            cy={C}
            r="210"
            fill="none"
            className="stroke-navy/25"
            strokeWidth="1"
            strokeDasharray="1320"
            strokeDashoffset={assembled ? 0 : 1320}
            style={{ transition: "stroke-dashoffset 2.4s var(--ease-out-expo) 0.6s", transform: "rotate(-90deg)", transformOrigin: "300px 300px" }}
          />
          <circle cx={C} cy={C} r="118" fill="none" className="stroke-navy/10" strokeWidth="1" />
          {edges.map(([a, b], i) => {
            const na = nodes[a];
            const nb = nodes[b];
            if (!na || !nb) return null;
            return (
              <line
                key={i}
                x1={na.x}
                y1={na.y}
                x2={nb.x}
                y2={nb.y}
                className={b === 12 ? "stroke-teal/50" : "stroke-navy/30"}
                strokeWidth="1"
                style={{ opacity: assembled ? 1 : 0, transition: `opacity 1.2s ease ${0.9 + i * 0.04}s` }}
              />
            );
          })}
        </g>
        <g style={{ transform: "translate(calc(var(--px, 0) * 10px), calc(var(--py, 0) * 10px))", transition: "transform 0.6s var(--ease-out-expo)" }}>
          {nodes.map((n, i) => {
            const s = scatter[i] ?? [C, C];
            const x = assembled ? n.x : (s[0] ?? C);
            const y = assembled ? n.y : (s[1] ?? C);
            const isRing = i < 6;
            const isCenter = i === 12;
            return (
              <g key={i} style={{ transform: `translate(${x}px, ${y}px)`, transition: `transform 1.8s var(--ease-out-expo) ${i * 0.05}s` }}>
                {isCenter ? (
                  <>
                    <circle r="34" className="fill-navy" />
                    <circle r="44" fill="none" className="stroke-copper" strokeWidth="1" />
                  </>
                ) : isRing ? (
                  <>
                    <circle r="9" className={i === 0 ? "fill-copper" : "fill-navy"} />
                    <circle r="16" fill="none" className="stroke-navy/20" strokeWidth="1" />
                  </>
                ) : (
                  <rect x="-4" y="-4" width="8" height="8" className="fill-teal" />
                )}
              </g>
            );
          })}
          <text x={C} y={C + 5} textAnchor="middle" className="fill-navy-foreground font-mono text-[13px] tracking-[0.12em]" style={{ opacity: assembled ? 1 : 0, transition: "opacity 1s ease 1.6s" }}>
            360
          </text>
          {ring.map((n, i) => {
            const dx = n.x - C;
            const dy = n.y - C;
            return (
              <text
                key={i}
                x={n.x + dx * 0.16}
                y={n.y + dy * 0.16 + 4}
                textAnchor={Math.abs(dx) < 10 ? "middle" : dx > 0 ? "start" : "end"}
                className="fill-slate font-mono text-[11px] uppercase tracking-[0.14em]"
                style={{ opacity: assembled ? 1 : 0, transition: `opacity 1s ease ${1.8 + i * 0.08}s` }}
              >
                {labels[i]}
              </text>
            );
          })}
        </g>
      </svg>
    </div>
  );
}
