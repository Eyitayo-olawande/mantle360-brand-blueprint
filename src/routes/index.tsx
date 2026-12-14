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

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mantle360 — Organizational Knowledge & Capability Platform" },
      { name: "description", content: "Preserve institutional knowledge, develop people, strengthen policy accountability and see organizational capability — in one connected platform." },
      { property: "og:title", content: "Mantle360 — The Intelligence Behind Organizational Performance" },
      { property: "og:description", content: "Your organization knows more than its systems can remember. Mantle360 connects knowledge, people and performance." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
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
      <ContinuityExperience />
      <EnterpriseFoundation />
      <Industries />
      <Outcomes />
      <ResourcesPreview items={resources} />
      <ReadinessTeaser />
      <Closing />
    </>
  );
}
