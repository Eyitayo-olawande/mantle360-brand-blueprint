import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Mantle360" },
      { name: "description", content: "How Mantle360 collects, uses and protects personal data." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Privacy Policy — Mantle360" },
      { property: "og:description", content: "How Mantle360 collects, uses and protects personal data." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage
      title="Privacy Policy"
      sections={[
        { heading: "Who we are", body: "Details of the data controller will be added here." },
        { heading: "Information we collect", body: "Including information submitted through the demonstration request form: name, work email, organization, job title, industry, country and the areas you want to improve." },
        { heading: "How we use information", body: "To be completed." },
        { heading: "Legal basis (NDPA and GDPR)", body: "To be completed." },
        { heading: "Sharing and international transfers", body: "To be completed." },
        { heading: "Retention", body: "To be completed." },
        { heading: "Your rights", body: "To be completed." },
        { heading: "Contact", body: "To be completed." },
      ]}
    />
  ),
});
