import { useState } from "react";
import { Plus } from "lucide-react";
import { Eyebrow, Section } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const challenges = [
  {
    title: "Knowledge disappears when experienced employees leave.",
    explanation: "Processes, exceptions and decision context can depend on a few experienced people. A resignation or retirement exposes what was never documented.",
    response: "Keep documented procedures, guidance and lessons in a structured knowledge environment that successors can access and learn from.",
  },
  {
    title: "Scattered knowledge makes learning and development inconsistent.",
    explanation: "Guidance lives across drives, inboxes and disconnected systems. Onboarding and development become ad hoc, with no clear path or shared view of progress.",
    response: "Connect a searchable knowledge library to structured learning paths, departmental development and progress tracking.",
  },
  {
    title: "Policy distribution does not establish acknowledgement or understanding.",
    explanation: "Sending a policy by email tells you it was sent. It doesn't tell you it was read, acknowledged or understood.",
    response: "Record acknowledgement and attestation, then use knowledge checks to assess understanding. These are distinct forms of evidence.",
  },
  {
    title: "Organizational capability gaps remain difficult to identify.",
    explanation: "Completion alone does not show readiness. Disconnected learning, assessment and policy records make workforce capability difficult to evaluate.",
    response: "Review learning progress, assessment results and acknowledgement status together to identify development and follow-up needs.",
  },
];

export function Challenges() {
  const [open, setOpen] = useState(0);
  return (
    <Section tone="white" labelledBy="challenge-title">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <Eyebrow>The organizational challenge</Eyebrow>
            <h2 id="challenge-title" className="text-h2 mt-6 text-navy">
              Important knowledge is everywhere. <span className="text-muted-foreground">But is it connected?</span>
            </h2>
          </div>
        </div>
        <ol className="border-t border-navy/15 lg:col-span-8">
          {challenges.map((c, i) => {
            const isOpen = open === i;
            const id = `challenge-${i}`;
            return (
              <li key={c.title} className="border-b border-navy/15">
                <h3>
                  <button
                    type="button"
                    id={`challenge-button-${i}`}
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                    className="group grid w-full grid-cols-[3.5rem_minmax(0,1fr)_auto] items-start gap-4 py-7 text-left md:grid-cols-[6rem_minmax(0,1fr)_auto] md:py-9"
                  >
                    <span className={cn("font-mono text-3xl tracking-tight transition-colors md:text-5xl", isOpen ? "text-copper-ink" : "text-navy/25 group-hover:text-navy/50")}>
                      0{i + 1}
                    </span>
                    <span className={cn("text-h3 transition-colors", isOpen ? "text-navy" : "text-navy/70 group-hover:text-navy")}>{c.title}</span>
                    <Plus aria-hidden className={cn("mt-2 size-5 shrink-0 text-primary transition-transform duration-500", isOpen && "rotate-45")} />
                  </button>
                </h3>
                <div
                  id={id}
                  role="region"
                  aria-labelledby={`challenge-button-${i}`}
                  aria-hidden={!isOpen}
                  className={cn("grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out-expo)]", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
                >
                  <div className="overflow-hidden">
                    <div className="grid gap-8 pb-10 md:ml-[6rem] md:grid-cols-2 md:gap-0">
                      <div className="md:pr-8">
                        <p className="text-label text-muted-foreground">The reality</p>
                        <p className="mt-3 leading-relaxed text-foreground/80">{c.explanation}</p>
                      </div>
                      <div className="border-l-2 border-primary pl-6 md:pl-8">
                        <p className="text-label text-primary">How Mantle360 responds</p>
                        <p className="mt-3 leading-relaxed text-foreground">{c.response}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </Section>
  );
}
