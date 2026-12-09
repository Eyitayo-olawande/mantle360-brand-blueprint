import { useState } from "react";
import { Plus } from "lucide-react";
import { Eyebrow, Section } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

const challenges = [
  {
    title: "Knowledge disappears when experienced employees leave.",
    explanation: "Years of experience — how things really work, why decisions were made, who to call — often live only with the people who hold them. When they resign, retire or move roles, that understanding leaves too.",
    response: "Mantle360 gives organizations a structured place to capture procedures, guidance and lessons learned, so knowledge stays with the organization.",
  },
  {
    title: "Employees struggle to find the knowledge they need to perform.",
    explanation: "Guidance is scattered across drives, inboxes and messaging groups. People waste time searching, ask colleagues, or act on outdated versions.",
    response: "A central knowledge environment with structured organization and search puts current, authoritative guidance within reach.",
  },
  {
    title: "Policy distribution does not establish acknowledgement or understanding.",
    explanation: "Sending a policy by email tells you it was sent. It doesn't tell you it was read, acknowledged or understood.",
    response: "Policy acknowledgement, document attestation and knowledge checks create a record of accountability — and evidence of understanding.",
  },
  {
    title: "Organizational capability gaps remain difficult to identify.",
    explanation: "Without connected data on learning, assessment and acknowledgement, leaders can't see where capability is strong and where it's thin.",
    response: "Insights brings learning, assessment and compliance data together, so management can see gaps and act on them.",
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
