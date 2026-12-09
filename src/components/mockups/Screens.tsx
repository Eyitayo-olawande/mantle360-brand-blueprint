import { Check, FileText, Search } from "lucide-react";
import { Bar, UIFrame } from "./UIFrame";

export function KnowledgeScreen() {
  const docs = [
    ["Customer Onboarding Procedure", "Operations · v4.2", "Updated 3 days ago"],
    ["Credit Approval Guidelines", "Risk · v2.0", "Updated 2 weeks ago"],
    ["Branch Opening Checklist", "Operations · v1.6", "Updated last month"],
    ["Escalation Matrix", "Customer Service · v3.1", "Updated last month"],
  ];
  return (
    <UIFrame title="Knowledge">
      <div className="grid grid-cols-[9rem_minmax(0,1fr)]">
        <aside className="border-r border-border bg-ivory p-3 text-xs">
          {["All knowledge", "Policies", "Procedures", "Guidelines", "Learning resources"].map((x, i) => (
            <p key={x} className={i === 2 ? "bg-mist px-2 py-1.5 font-semibold text-navy" : "px-2 py-1.5 text-muted-foreground"}>{x}</p>
          ))}
        </aside>
        <div className="p-4">
          <div className="flex items-center gap-2 border border-input px-3 py-2 text-muted-foreground">
            <Search className="size-3.5" aria-hidden /> <span>onboarding procedure</span>
          </div>
          <ul className="mt-3 divide-y divide-border">
            {docs.map(([t, m, u], i) => (
              <li key={t} className="flex items-center gap-3 py-2.5">
                <FileText className={i === 0 ? "size-4 text-teal" : "size-4 text-slate"} aria-hidden />
                <div className="min-w-0 flex-1">
                  <p className="truncate font-semibold text-navy">{t}</p>
                  <p className="text-[11px] text-muted-foreground">{m}</p>
                </div>
                <span className="hidden text-[11px] text-muted-foreground sm:inline">{u}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </UIFrame>
  );
}

export function LearningScreen() {
  const steps = [["Welcome to the organization", 100], ["Our policies and values", 100], ["Your department's procedures", 60], ["Systems and tools", 0], ["Knowledge check", 0]] as const;
  return (
    <UIFrame title="Learning · New employee onboarding">
      <div className="p-5">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Learning path</p>
            <p className="text-base font-semibold text-navy">Operations onboarding</p>
          </div>
          <p className="font-mono text-2xl text-teal">52%</p>
        </div>
        <div className="mt-3"><Bar value={52} /></div>
        <ol className="mt-5 space-y-2">
          {steps.map(([t, p], i) => (
            <li key={t} className="flex items-center gap-3 border border-border px-3 py-2.5">
              <span className={p === 100 ? "flex size-5 items-center justify-center bg-teal text-white" : p > 0 ? "flex size-5 items-center justify-center border-2 border-teal font-mono text-[10px] text-teal" : "flex size-5 items-center justify-center border border-input font-mono text-[10px] text-muted-foreground"}>
                {p === 100 ? <Check className="size-3" aria-hidden /> : i + 1}
              </span>
              <span className={p === 0 ? "flex-1 text-muted-foreground" : "flex-1 font-medium text-navy"}>{t}</span>
              {p > 0 && p < 100 ? <span className="text-[11px] text-teal">In progress</span> : null}
            </li>
          ))}
        </ol>
      </div>
    </UIFrame>
  );
}

export function ComplianceScreen() {
  return (
    <UIFrame title="Compliance · Policy acknowledgement">
      <div className="grid sm:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="border-b border-border p-5 sm:border-b-0 sm:border-r">
          <p className="inline-block bg-copper/15 px-2 py-0.5 text-[11px] font-semibold text-navy">Updated policy</p>
          <p className="mt-2 text-base font-semibold text-navy">Code of Conduct — 2026 revision</p>
          <div className="mt-3 space-y-1.5" aria-hidden>
            {[100, 92, 96, 70, 88, 60].map((w, i) => <div key={i} className="h-1.5 bg-mist" style={{ width: `${w}%` }} />)}
          </div>
          <label className="mt-5 flex items-start gap-2 text-xs">
            <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center bg-teal text-white"><Check className="size-3" aria-hidden /></span>
            I have read and understood this policy and agree to comply with it.
          </label>
          <div className="mt-4 inline-block bg-teal px-4 py-2 text-xs font-semibold text-white">Acknowledge policy</div>
        </div>
        <div className="p-5">
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Acknowledgement status</p>
          {[["Operations", 84], ["Finance", 71], ["Customer Service", 58], ["Technology", 92]].map(([d, v]) => (
            <div key={d} className="mt-3">
              <div className="flex justify-between text-xs"><span>{d}</span><span className="font-mono">{v}%</span></div>
              <div className="mt-1"><Bar value={Number(v)} tone={Number(v) < 65 ? "copper" : "teal"} /></div>
            </div>
          ))}
        </div>
      </div>
    </UIFrame>
  );
}

export function AssessmentScreen() {
  return (
    <UIFrame title="Assessment · Knowledge check">
      <div className="p-5">
        <div className="flex justify-between text-[11px] text-muted-foreground"><span>Credit Approval Guidelines</span><span className="font-mono">Question 4 of 10</span></div>
        <div className="mt-2"><Bar value={40} /></div>
        <p className="mt-5 text-base font-semibold leading-snug text-navy">Which approval level is required for a facility above the branch limit?</p>
        <ul className="mt-4 space-y-2">
          {["Branch manager", "Regional credit committee", "Relationship officer", "Any senior staff member"].map((o, i) => (
            <li key={o} className={i === 1 ? "flex items-center gap-3 border-2 border-teal bg-teal/5 px-3 py-2.5 font-medium text-navy" : "flex items-center gap-3 border border-border px-3 py-2.5"}>
              <span className={i === 1 ? "size-3.5 rounded-full border-4 border-teal" : "size-3.5 rounded-full border border-input"} />
              {o}
            </li>
          ))}
        </ul>
      </div>
    </UIFrame>
  );
}

export function InsightsScreen() {
  const bars = [62, 74, 58, 81, 69, 88, 77];
  return (
    <UIFrame title="Insights · Organizational overview">
      <div className="grid grid-cols-3 divide-x divide-border border-b border-border">
        {[["Learning completion", "68%"], ["Policies acknowledged", "79%"], ["Avg. assessment", "72%"]].map(([k, v]) => (
          <div key={k} className="p-4">
            <p className="text-[10px] uppercase leading-tight tracking-wider text-muted-foreground">{k}</p>
            <p className="mt-1 font-mono text-xl text-navy">{v}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
        <div>
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Learning progress by month</p>
          <div className="mt-3 flex h-28 items-end gap-2" aria-hidden>
            {bars.map((b, i) => <div key={i} className={i === bars.length - 1 ? "flex-1 bg-teal" : "flex-1 bg-navy/15"} style={{ height: `${b}%` }} />)}
          </div>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-wider text-muted-foreground">Capability gaps</p>
          {[["Risk procedures", "High"], ["New system", "Medium"], ["Customer escalation", "Low"]].map(([t, l]) => (
            <div key={t} className="mt-2 flex items-center justify-between border-b border-border pb-2 text-xs">
              <span>{t}</span>
              <span className={l === "High" ? "font-semibold text-copper" : "text-muted-foreground"}>{l}</span>
            </div>
          ))}
        </div>
      </div>
    </UIFrame>
  );
}

export function PeopleScreen() {
  const rows = [["A. Okafor", "Operations", "Supervisor readiness", 80], ["T. Bello", "Finance", "Leadership program", 45], ["K. Mensah", "Risk", "Credit fundamentals", 100], ["J. Adeyemi", "Customer Service", "Onboarding", 30]] as const;
  return (
    <UIFrame title="People · Development assignments">
      <table className="w-full text-left text-xs">
        <thead className="bg-ivory text-[10px] uppercase tracking-wider text-muted-foreground">
          <tr><th className="px-4 py-2 font-medium">Employee</th><th className="px-2 py-2 font-medium">Department</th><th className="hidden px-2 py-2 font-medium sm:table-cell">Assignment</th><th className="px-4 py-2 font-medium">Progress</th></tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.map(([n, d, a, p]) => (
            <tr key={n}>
              <td className="px-4 py-3 font-semibold text-navy">{n}</td>
              <td className="px-2 py-3 text-muted-foreground">{d}</td>
              <td className="hidden px-2 py-3 sm:table-cell">{a}</td>
              <td className="w-28 px-4 py-3"><Bar value={p} tone={p === 100 ? "navy" : "teal"} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex justify-end border-t border-border p-3"><span className="bg-teal px-3 py-1.5 text-[11px] font-semibold text-white">Nominate for program</span></div>
    </UIFrame>
  );
}
