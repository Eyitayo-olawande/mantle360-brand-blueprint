import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { areas, areaScore, maturityLevel, overallScore, scale, type Answers } from "@/lib/readiness-model";
import { PageHero } from "@/components/site/PageHero";
import { CtaLink, Eyebrow, Section } from "@/components/site/primitives";
import { track } from "@/lib/analytics";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/readiness")({
  head: () => ({
    meta: [
      { title: "How Connected Is Your Organization's Knowledge? — Readiness Self-Assessment | Mantle360" },
      { name: "description", content: "A free, indicative self-assessment of knowledge management, employee learning, policy accountability, knowledge continuity and capability visibility." },
      { property: "og:title", content: "How connected is your organization's knowledge?" },
      { property: "og:description", content: "Take the 5-minute indicative self-assessment." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReadinessPage,
});

function ReadinessPage() {
  const [step, setStep] = useState(0); // 0..areas.length-1 questions, areas.length = results
  const [answers, setAnswers] = useState<Answers>({});
  const done = step >= areas.length;
  const area = areas[step];

  const scores = useMemo(() => areas.map((a) => ({ area: a, score: areaScore(answers[a.id] ?? []) })), [answers]);
  const overall = overallScore(scores.map((s) => s.score));
  const level = maturityLevel(overall);

  const setAnswer = (areaId: string, q: number, v: number) =>
    setAnswers((prev) => {
      const list = [...(prev[areaId] ?? [])];
      list[q] = v;
      return { ...prev, [areaId]: list };
    });

  const areaComplete = area ? area.questions.every((_, i) => typeof answers[area.id]?.[i] === "number") : true;

  return (
    <>
      <PageHero eyebrow="Readiness self-assessment" title="How connected is your organization's knowledge?" lead="Twenty statements across five areas. Rate how well each describes your organization today. It takes about five minutes." />
      <Section tone="white">
        <p className="border-l-2 border-copper bg-ivory px-4 py-3 text-sm">Indicative self-assessment — not an audited or certified organizational rating. Your answers stay in your browser and are not sent anywhere.</p>

        <ol className="mt-10 grid grid-cols-6 gap-1" aria-label="Progress">
          {[...areas.map((a) => a.name), "Results"].map((n, i) => (
            <li key={n} className="min-w-0">
              <span className={cn("block h-1", i < step ? "bg-primary" : i === step ? "bg-copper" : "bg-mist")} />
              <span className={cn("mt-2 hidden truncate text-xs md:block", i === step ? "font-semibold text-navy" : "text-muted-foreground")}>{n}</span>
            </li>
          ))}
        </ol>

        {!done && area ? (
          <div key={area.id} className="mt-14 animate-in fade-in duration-500">
            <Eyebrow index={`0${step + 1}`}>{area.name}</Eyebrow>
            <ol className="mt-8 space-y-10">
              {area.questions.map((q, qi) => (
                <li key={q}>
                  <fieldset>
                    <legend className="text-xl font-semibold tracking-tight text-navy">{q}</legend>
                    <div className="mt-4 grid grid-cols-5 gap-1">
                      {scale.map((label, v) => {
                        const checked = answers[area.id]?.[qi] === v;
                        return (
                          <label key={label} className={cn("cursor-pointer border px-2 py-3 text-center text-xs font-medium transition-colors sm:text-sm has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary", checked ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-navy")}>
                            <input type="radio" aria-label={`${v} — ${label}`} className="sr-only" name={`${area.id}-${qi}`} checked={checked} onChange={() => setAnswer(area.id, qi, v)} />
                            <span className="block font-mono text-[10px] opacity-60">{v}</span>
                            {label}
                          </label>
                        );
                      })}
                    </div>
                  </fieldset>
                </li>
              ))}
            </ol>
            <div className="mt-12 flex items-center justify-between border-t border-border pt-6">
              <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="min-h-12 px-2 font-semibold text-muted-foreground disabled:opacity-30">← Back</button>
              <button
                type="button"
                disabled={!areaComplete}
                onClick={() => {
                  const next = step + 1;
                  setStep(next);
                  if (next === areas.length) track("readiness_completed", {});
                  window.scrollTo({ top: 0 });
                }}
                className="h-12 bg-primary px-6 font-semibold text-primary-foreground transition-colors hover:bg-navy disabled:cursor-not-allowed disabled:opacity-40"
              >
                {step === areas.length - 1 ? "See my results" : "Next area"} →
              </button>
            </div>
            {!areaComplete ? <p className="mt-3 text-right text-sm text-muted-foreground">Answer all four statements to continue.</p> : null}
          </div>
        ) : (
          <div className="mt-14 animate-in fade-in duration-500">
            <div className="grid gap-10 bg-navy p-8 text-navy-foreground md:grid-cols-[auto_minmax(0,1fr)] md:p-12">
              <div>
                <p className="text-label text-copper-bright">Overall score</p>
                <p className="mt-2 font-mono text-7xl">{overall}</p>
              </div>
              <div>
                <p className="text-label text-navy-foreground/60">Maturity level</p>
                <p className="text-h2 mt-2">{level.name}</p>
                <p className="mt-4 max-w-xl text-navy-foreground/75">{level.body}</p>
              </div>
            </div>

            <h2 className="text-h3 mt-14 text-navy">Area breakdown</h2>
            <ul className="mt-6 border-t border-navy/15">
              {scores.map(({ area: a, score }) => (
                <li key={a.id} className="grid gap-3 border-b border-navy/15 py-6 md:grid-cols-[16rem_minmax(0,1fr)_4rem] md:items-center">
                  <span className="font-semibold text-navy">{a.name}</span>
                  <span className="h-2 bg-mist"><span className={cn("block h-full", score < 60 ? "bg-copper" : "bg-primary")} style={{ width: `${score}%` }} /></span>
                  <span className="font-mono text-navy md:text-right">{score}</span>
                </li>
              ))}
            </ul>

            <h2 className="text-h3 mt-14 text-navy">Recommendations</h2>
            <ul className="mt-6 space-y-4">
              {[...scores].sort((a, b) => a.score - b.score).filter((s) => s.score < 80).slice(0, 3).map(({ area: a }) => (
                <li key={a.id} className="border-l-2 border-primary bg-ivory p-5">
                  <p className="text-label text-primary">{a.name}</p>
                  <p className="mt-2 text-navy">{a.recommendation}</p>
                </li>
              ))}
              {scores.every((s) => s.score >= 80) ? <li className="text-muted-foreground">Every area scores 80 or above. Focus on sustaining the practices you have.</li> : null}
            </ul>

            <details className="mt-12 text-sm text-muted-foreground">
              <summary className="cursor-pointer font-semibold text-navy">How the score is calculated</summary>
              <p className="mt-3 max-w-2xl leading-relaxed">Each answer scores 0 (Not at all) to 4 (Fully). An area's score is its average answer divided by 4, as a percentage. The overall score is the average of the five area scores. Levels: Fragmented 0–39, Emerging 40–59, Developing 60–79, Connected 80–100.</p>
            </details>

            <div className="mt-12 flex flex-col gap-3 sm:flex-row">
              <CtaLink to="/demo" search={{ source: "readiness", score: overall }}>Discuss your results with Mantle360</CtaLink>
              <button type="button" onClick={() => { setAnswers({}); setStep(0); }} className="min-h-12 px-6 font-semibold text-primary">Start again</button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground"><Link to="/platform" className="underline underline-offset-4">Explore the platform</Link></p>
          </div>
        )}
      </Section>
    </>
  );
}
