import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Mantle360" },
      { name: "description", content: "Terms governing use of the Mantle360 website." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Terms of Use | Mantle360" },
      { property: "og:description", content: "Terms governing use of the Mantle360 website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => (
    <LegalPage
      title="Terms of Use"
      sections={[
        { heading: "Acceptance of terms", body: "To be completed." },
        { heading: "Use of the website", body: "To be completed." },
        { heading: "Intellectual property", body: "To be completed." },
        { heading: "Disclaimers", body: "To be completed." },
        { heading: "Limitation of liability", body: "To be completed." },
        { heading: "Governing law", body: "To be completed." },
        { heading: "Changes and contact", body: "To be completed." },
      ]}
    />
  ),
});
