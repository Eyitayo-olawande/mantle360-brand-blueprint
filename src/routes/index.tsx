import { createFileRoute } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { resourcesQuery } from "@/lib/cms";
import { Hero } from "@/components/home/Hero";
import { Challenges } from "@/components/home/Challenges";
import { Ecosystem } from "@/components/home/Ecosystem";
import { Showcase } from "@/components/home/Showcase";
import { ContinuityExperience } from "@/components/home/ContinuityExperience";
import { EnterpriseFoundation } from "@/components/product/EnterpriseFoundation";
import { Industries } from "@/components/home/Industries";
import { Outcomes } from "@/components/home/Outcomes";
import { ResourcesPreview } from "@/components/home/ResourcesPreview";
import { Closing, ReadinessTeaser } from "@/components/home/Closing";
import { MidCta } from "@/components/home/MidCta";
import { company } from "@/content/company";

// Structured data for the home page. Only descriptive facts that the page itself states: no prices,
// ratings or other claims.
const homeJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${company.siteUrl}/#website`,
      url: company.siteUrl,
      name: company.name,
      description: company.tagline,
      publisher: { "@type": "Organization", name: company.name, url: company.siteUrl },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${company.siteUrl}/#platform`,
      name: company.name,
      url: company.siteUrl,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      description:
        "An organizational knowledge and capability platform that connects knowledge, learning, assessment, policy accountability, people and insights.",
      publisher: { "@type": "Organization", name: company.name, url: company.siteUrl },
    },
  ],
});

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mantle360 | Organizational Knowledge & Capability Platform" },
      { name: "description", content: "Preserve institutional knowledge, develop people, strengthen policy accountability and see organizational capability in one connected platform." },
      { property: "og:title", content: "Mantle360 | The Intelligence Behind Organizational Performance" },
      { property: "og:description", content: "Your organization knows more than its systems can remember. Mantle360 connects knowledge, people and performance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: homeJsonLd }],
  }),
  loader: ({ context }) => context.queryClient.ensureQueryData(resourcesQuery),
  component: Index,
});

function Index() {
  const { data: resources } = useSuspenseQuery(resourcesQuery);
  return (
    <>
      <Hero />
      <Challenges />
      <Ecosystem />
      <Showcase />
      <MidCta
        id="cta-after-product"
        title="Want to see these views around your organization?"
        body="We will walk through the connected product using your departments, roles and requirements."
        secondary={{ to: "/readiness", label: "Assess your readiness" }}
      />
      <ContinuityExperience />
      <EnterpriseFoundation />
      <Industries />
      <MidCta
        id="cta-after-industries"
        title="Which of these looks like your organization?"
        body="Tell us your sector and priorities, and we will tailor the demonstration to them."
      />
      <Outcomes />
      <ResourcesPreview items={resources} />
      <ReadinessTeaser />
      <Closing />
    </>
  );
}
