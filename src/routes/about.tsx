import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/content/company";
import { PageHero } from "@/components/site/PageHero";
import { Eyebrow, Reveal, Section } from "@/components/site/primitives";
import { Closing } from "@/components/home/Closing";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Mantle360 | The Intelligence Behind Organizational Performance" },
      { name: "description", content: "Mantle360 helps organizations preserve institutional knowledge, develop people and strengthen accountability. Learn about our mission and approach." },
      { property: "og:title", content: "About Mantle360" },
      { property: "og:description", content: "Connecting knowledge, people and performance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const principles = [
  ["Knowledge is an organizational asset", "What an organization learns should outlast any single role or tenure."],
  ["Connection over collection", "Knowledge, learning, accountability and insight are most valuable when they inform each other."],
  ["Evidence over assumption", "Leaders deserve to see capability, not guess at it."],
  ["Built in Africa, for the world", "We start with organizations in Nigeria and across Africa, with a platform designed for organizations anywhere."],
];

function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Mantle360" title={<>The intelligence behind <span className="text-copper">organizational performance.</span></>} lead="Mantle360 exists because organizations know more than their systems can remember. We build the platform that connects institutional knowledge, people and performance." />
      <Section tone="white">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><Eyebrow>Our mission</Eyebrow></div>
          <p className="text-h2 text-navy lg:col-span-8">To help organizations keep what they know, develop the people who carry it forward, and see the capability that drives their performance.</p>
        </div>
      </Section>
      {company.foundingStory ? (
        <Section tone="ivory">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4"><Eyebrow>Our story</Eyebrow></div>
            <p className="text-lead text-foreground/85 lg:col-span-8">{company.foundingStory}</p>
          </div>
        </Section>
      ) : null}
      <Section tone="mist">
        <Eyebrow>Our approach</Eyebrow>
        <ol className="mt-10 grid gap-px bg-navy/15 md:grid-cols-2">
          {principles.map(([t, b], i) => (
            <Reveal as="li" key={t} delay={i * 80} className="bg-mist p-8 md:p-10">
              <p className="font-mono text-xs text-copper-ink">0{i + 1}</p>
              <p className="text-h3 mt-6 text-navy">{t}</p>
              <p className="mt-3 leading-relaxed text-muted-foreground">{b}</p>
            </Reveal>
          ))}
        </ol>
      </Section>
      {company.leadership.length > 0 ? (
        <Section tone="white">
          <Eyebrow>Leadership</Eyebrow>
          <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {company.leadership.map((p) => <li key={p.name}><p className="text-xl font-semibold text-navy">{p.name}</p><p className="text-muted-foreground">{p.role}</p></li>)}
          </ul>
        </Section>
      ) : null}
      <Section tone="ivory">
        <Eyebrow>Contact</Eyebrow>
        <dl className="mt-8 grid gap-6 sm:grid-cols-2">
          <div><dt className="text-label text-muted-foreground">Demonstrations and enquiries</dt><dd className="mt-2 text-xl font-semibold"><a href={`mailto:${company.demoEmail}`} className="text-primary">{company.demoEmail}</a></dd></div>
          {company.phone ? <div><dt className="text-label text-muted-foreground">Telephone</dt><dd className="mt-2 text-xl font-semibold"><a href={company.phoneHref} className="text-primary">{company.phone}</a>{company.phoneHours ? <span className="mt-1 block text-sm font-normal text-muted-foreground">Staffed {company.phoneHours}</span> : null}</dd></div> : null}
          {company.headquarters ? <div><dt className="text-label text-muted-foreground">{company.legalName ? `Office, ${company.legalName}` : "Office"}</dt><dd className="mt-2 text-xl font-semibold text-navy">{company.headquarters}</dd></div> : null}
        </dl>
      </Section>
      <Closing />
    </>
  );
}
