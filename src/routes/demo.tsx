import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useMutation } from "@tanstack/react-query";
import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { Check } from "lucide-react";
import { countryOptions, demoRequestSchema, goalOptions, industryOptions, isPersonalEmail } from "@/lib/demo-schema";
import { submitDemoRequest } from "@/lib/demo.functions";
import { track } from "@/lib/analytics";
import { company } from "@/content/company";
import { Eyebrow } from "@/components/site/primitives";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/demo")({
  validateSearch: z.object({ source: z.string().optional(), score: z.number().optional() }),
  head: () => ({
    meta: [
      { title: "Request a Demonstration | Mantle360" },
      { name: "description", content: "Book a personalized demonstration of Mantle360, the organizational knowledge and capability platform." },
      { property: "og:title", content: "Request a Mantle360 Demonstration" },
      { property: "og:description", content: "See how Mantle360 connects knowledge, people and performance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: DemoPage,
});

type Errors = Partial<Record<string, string>>;
const field = "mt-2 block h-12 w-full border border-input bg-card px-4 text-base text-foreground outline-hidden transition-colors focus:border-primary focus:ring-2 focus:ring-primary/20 aria-[invalid=true]:border-destructive";

function DemoPage() {
  const search = Route.useSearch();
  const startedAt = useRef(Date.now());
  const submit = useServerFn(submitDemoRequest);
  const [errors, setErrors] = useState<Errors>({});
  const [goals, setGoals] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const mutation = useMutation({ mutationFn: submit });

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const raw = {
      fullName: String(fd.get("fullName") ?? ""),
      workEmail: String(fd.get("workEmail") ?? ""),
      organization: String(fd.get("organization") ?? ""),
      jobTitle: String(fd.get("jobTitle") ?? ""),
      industry: String(fd.get("industry") ?? ""),
      country: String(fd.get("country") ?? ""),
      goals,
      message: String(fd.get("message") ?? "") || undefined,
      consent: fd.get("consent") === "on",
      source: search.source ? `${search.source}${search.score !== undefined ? `:${search.score}` : ""}` : "demo-page",
      website: String(fd.get("website") ?? ""),
      elapsedMs: Date.now() - startedAt.current,
    };
    const parsed = demoRequestSchema.safeParse(raw);
    if (!parsed.success) {
      const errs: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = String(issue.path[0] ?? "form");
        errs[k] ??= issue.message;
      }
      setErrors(errs);
      const first = Object.keys(errs)[0];
      if (first) document.getElementById(`f-${first}`)?.focus();
      return;
    }
    setErrors({});
    mutation.mutate(
      { data: parsed.data },
      { onSuccess: (r) => r.ok && track("demo_request_submitted", { industry: parsed.data.industry, country: parsed.data.country }) },
    );
  };

  const succeeded = mutation.data?.ok === true;
  const serverError = mutation.data && !mutation.data.ok ? mutation.data.error : mutation.isError ? "We couldn't send your request. Please check your connection and try again." : null;

  return (
    <section className="bg-background">
      <div className="container-site grid gap-14 py-14 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow>Request a demonstration</Eyebrow>
          <h1 className="text-h1 mt-7 text-navy">See Mantle360 with your organization in mind.</h1>
          <p className="text-lead mt-7 text-muted-foreground">Tell us about your organization and what you want to improve. We'll tailor a demonstration to your priorities.</p>
          <ul className="mt-12 space-y-5 border-t border-navy/15 pt-8">
            {["A connected product walkthrough focused on your priorities", "Your departments, roles, learning and policy requirements", "Security documentation, integrations and deployment considerations", "Enterprise pricing and implementation options"].map((t) => (
              <li key={t} className="flex gap-4"><Check aria-hidden className="mt-0.5 size-5 shrink-0 text-primary" /><span className="text-navy">{t}</span></li>
            ))}
          </ul>
          <p className="mt-10 text-sm text-muted-foreground">
            Prefer email? <a href={`mailto:${company.demoEmail}`} onClick={() => track("contact_click", { method: "email", location: "demo-page" })} className="font-semibold text-primary">{company.demoEmail}</a>
            {company.phone ? <> Or call <a href={company.phoneHref} onClick={() => track("contact_click", { method: "phone", location: "demo-page" })} className="font-semibold text-primary">{company.phone}</a>{company.phoneHours ? `, staffed ${company.phoneHours}` : ""}.</> : null}
          </p>
        </div>

        <div className="lg:col-span-7">
          {succeeded ? (
            <div role="status" className="border border-primary/30 bg-card p-10 md:p-14">
              <span className="flex size-12 items-center justify-center bg-primary text-primary-foreground"><Check aria-hidden /></span>
              <h2 className="text-h2 mt-8 text-navy">Thank you. Your request has been received.</h2>
              <p className="mt-4 max-w-md text-muted-foreground">Your details have been saved for the Mantle360 team to review. For direct contact, email <a href={`mailto:${company.demoEmail}`} className="font-semibold text-primary">{company.demoEmail}</a>.</p>
              <Link to="/platform" className="mt-8 inline-block font-semibold text-primary">Explore the platform meanwhile →</Link>
            </div>
          ) : (
            <form noValidate onSubmit={onSubmit} className="border border-border bg-card p-6 md:p-10" aria-describedby="form-note">
              <p id="form-note" className="text-sm text-muted-foreground">All fields are required unless marked optional.</p>
              {Object.keys(errors).length > 0 ? <p role="alert" className="mt-4 text-sm text-destructive">Please check the highlighted fields. Each message explains what is needed.</p> : null}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <Field id="fullName" label="Full name" error={errors["fullName"]}><input id="f-fullName" name="fullName" autoComplete="name" className={field} aria-invalid={!!errors["fullName"]} aria-describedby="e-fullName" /></Field>
                <Field id="workEmail" label="Work email" error={errors["workEmail"]} hint={isPersonalEmail(email) ? "This looks like a personal address. A work email helps us prepare." : undefined}>
                  <input id="f-workEmail" name="workEmail" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={field} aria-invalid={!!errors["workEmail"]} aria-describedby="e-workEmail" />
                </Field>
                <Field id="organization" label="Organization" error={errors["organization"]}><input id="f-organization" name="organization" autoComplete="organization" className={field} aria-invalid={!!errors["organization"]} aria-describedby="e-organization" /></Field>
                <Field id="jobTitle" label="Job title" error={errors["jobTitle"]}><input id="f-jobTitle" name="jobTitle" autoComplete="organization-title" className={field} aria-invalid={!!errors["jobTitle"]} aria-describedby="e-jobTitle" /></Field>
                <Field id="industry" label="Industry" error={errors["industry"]}>
                  <select id="f-industry" name="industry" defaultValue="" className={field} aria-invalid={!!errors["industry"]} aria-describedby="e-industry">
                    <option value="" disabled>Select…</option>
                    {industryOptions.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </Field>
                <Field id="country" label="Country" error={errors["country"]}>
                  <select id="f-country" name="country" defaultValue="" className={field} aria-invalid={!!errors["country"]} aria-describedby="e-country">
                    <option value="" disabled>Select…</option>
                    {countryOptions.map((o) => <option key={o}>{o}</option>)}
                  </select>
                </Field>
              </div>

              <fieldset className="mt-8" aria-describedby="e-goals">
                <legend className="text-sm font-semibold text-navy">What does your organization want to improve?</legend>
                <div id="f-goals" tabIndex={-1} className="mt-3 grid gap-2 sm:grid-cols-2">
                  {goalOptions.map((g) => {
                    const on = goals.includes(g);
                    return (
                      <label key={g} className={cn("flex cursor-pointer items-start gap-3 border px-4 py-3 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary", on ? "border-primary bg-primary/5" : "border-border hover:border-navy/40")}>
                        <input type="checkbox" className="mt-0.5 accent-[var(--teal)]" checked={on} onChange={() => setGoals((p) => (on ? p.filter((x) => x !== g) : [...p, g]))} />
                        {g}
                      </label>
                    );
                  })}
                </div>
                {errors["goals"] ? <p id="e-goals" className="mt-2 text-sm text-destructive">{errors["goals"]}</p> : null}
              </fieldset>

              <div className="mt-6">
                <label htmlFor="f-message" className="text-sm font-semibold text-navy">Anything else we should know? <span className="font-normal text-muted-foreground">(optional)</span></label>
                <textarea id="f-message" name="message" rows={4} maxLength={2000} className={cn(field, "h-auto py-3")} />
              </div>

              {/* Honeypot: hidden from people, tempting to bots */}
              <div hidden>
                <label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>

              <label className="mt-8 flex items-start gap-3 text-sm">
                <input id="f-consent" type="checkbox" name="consent" className="mt-0.5 size-4 accent-[var(--teal)]" aria-invalid={!!errors["consent"]} aria-describedby="e-consent" />
                <span>I agree that Mantle360 may contact me about this request and store the information I've provided, as described in the <Link to="/privacy" className="font-semibold text-primary underline underline-offset-2">Privacy Policy</Link>.</span>
              </label>
              {errors["consent"] ? <p id="e-consent" className="mt-2 text-sm text-destructive">{errors["consent"]}</p> : null}

              {serverError ? <p role="alert" className="mt-6 border-l-2 border-destructive bg-destructive/5 px-4 py-3 text-sm text-destructive">{serverError}</p> : null}

              <button type="submit" disabled={mutation.isPending} className="mt-8 inline-flex h-14 w-full items-center justify-center bg-primary px-8 font-semibold text-primary-foreground transition-colors hover:bg-navy disabled:opacity-60 sm:w-auto">
                {mutation.isPending ? "Sending…" : serverError ? "Try again" : "Request a Demonstration"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Field({ id, label, error, hint, children }: { id: string; label: string; error?: string | undefined; hint?: string | undefined; children: ReactNode }) {
  return (
    <div>
      <label htmlFor={`f-${id}`} className="text-sm font-semibold text-navy">{label}</label>
      {children}
      <p id={`e-${id}`} className={cn(error || hint ? "mt-2 text-sm" : "sr-only", error ? "text-destructive" : "text-copper-ink")}>{error ?? hint ?? ""}</p>
    </div>
  );
}
