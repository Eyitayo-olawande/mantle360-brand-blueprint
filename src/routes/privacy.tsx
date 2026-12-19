import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { legalPagesPublished, privacySections } from "@/content/legal";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | Mantle360" },
      { name: "description", content: "How Mantle360 collects, uses and protects personal data." },
      ...(legalPagesPublished ? [] : [{ name: "robots", content: "noindex" }]),
      { property: "og:title", content: "Privacy Policy | Mantle360" },
      { property: "og:description", content: "How Mantle360 collects, uses and protects personal data." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <LegalPage title="Privacy Policy" lead="How Mantle360 collects, uses and protects personal data." sections={privacySections} />,
});
