import type { ReactNode } from "react";
import { Eyebrow } from "./primitives";

export function PageHero({ eyebrow, index, title, lead, children, aside }: { eyebrow: string; index?: string; title: ReactNode; lead?: ReactNode; children?: ReactNode; aside?: ReactNode }) {
  return (
    <section className="border-b border-border bg-background">
      <div className="container-site grid gap-10 pb-16 pt-14 md:pb-24 md:pt-24 lg:grid-cols-12">
        <div className={aside ? "lg:col-span-7" : "lg:col-span-10"}>
          <Eyebrow {...(index ? { index } : {})}>{eyebrow}</Eyebrow>
          <h1 className="text-h1 mt-7 text-navy">{title}</h1>
          {lead ? <p className="text-lead mt-7 max-w-2xl text-muted-foreground">{lead}</p> : null}
          {children ? <div className="mt-10">{children}</div> : null}
        </div>
        {aside ? <div className="lg:col-span-5">{aside}</div> : null}
      </div>
    </section>
  );
}
