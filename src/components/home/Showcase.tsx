import { useEffect, useRef, useState, type ComponentType } from "react";
import { Eyebrow, Section } from "@/components/site/primitives";
import { AssessmentScreen, ComplianceScreen, InsightsScreen, KnowledgeScreen, LearningScreen } from "@/components/mockups/Screens";
import { cn } from "@/lib/utils";

const journeys: { title: string; body: string; who: string; Screen: ComponentType }[] = [
  { title: "Discover organizational knowledge", who: "Every employee", body: "Employees search one structured environment for the current procedure, policy or guideline — instead of asking around or relying on old copies.", Screen: KnowledgeScreen },
  { title: "Assign and complete structured learning", who: "Managers and learners", body: "Learning paths take new and existing employees through what they need to know, with progress visible at every step.", Screen: LearningScreen },
  { title: "Review and acknowledge updated policies", who: "Compliance and employees", body: "When a policy changes, employees review and acknowledge it, and the organization sees acknowledgement status by department.", Screen: ComplianceScreen },
  { title: "Assess employee knowledge and readiness", who: "Learning and HR teams", body: "Knowledge checks and assessments show whether people understand what they've learned and are ready for what's next.", Screen: AssessmentScreen },
  { title: "Explore organizational insights and reports", who: "Leadership", body: "Leaders see learning, assessment and acknowledgement together, and where capability gaps need attention.", Screen: InsightsScreen },
];

export function Showcase() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset["index"] ?? 0));
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);

  const ActiveScreen = journeys[active]?.Screen ?? KnowledgeScreen;

  return (
    <Section tone="ivory" labelledBy="showcase-title">
      <div className="max-w-3xl">
        <Eyebrow>The product</Eyebrow>
        <h2 id="showcase-title" className="text-h2 mt-6 text-navy">From organizational knowledge to measurable capability.</h2>
      </div>
      <div className="mt-16 grid gap-12 lg:grid-cols-12">
        <ol className="lg:col-span-5">
          {journeys.map((j, i) => (
            <li
              key={j.title}
              ref={(el) => { refs.current[i] = el; }}
              data-index={i}
              className="border-t border-navy/15 py-10 lg:flex lg:min-h-[60vh] lg:flex-col lg:justify-center lg:py-0"
            >
              <p className="text-label flex gap-3">
                <span className="text-copper">0{i + 1}</span>
                <span className="text-muted-foreground">{j.who}</span>
              </p>
              <h3 className={cn("text-h3 mt-4 transition-colors duration-500", active === i ? "text-navy" : "text-navy lg:text-navy/35")}>{j.title}</h3>
              <p className={cn("mt-4 max-w-md leading-relaxed transition-opacity duration-500", active === i ? "text-muted-foreground" : "text-muted-foreground lg:opacity-40")}>{j.body}</p>
              <div className="mt-8 lg:hidden"><j.Screen /></div>
            </li>
          ))}
        </ol>
        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-[calc(50vh-15rem)]">
            <div key={active} className="animate-in fade-in slide-in-from-bottom-3 duration-700">
              <ActiveScreen />
            </div>
            <div className="mt-6 flex gap-2" aria-hidden>
              {journeys.map((j, i) => <span key={j.title} className={cn("h-0.5 flex-1 transition-colors", i === active ? "bg-copper" : "bg-navy/15")} />)}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
