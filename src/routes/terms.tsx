import { createFileRoute } from "@tanstack/react-router";
import { LegalPage } from "@/components/site/LegalPage";
import { legalPagesPublished, termsSections } from "@/content/legal";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Use | Mantle360" },
      { name: "description", content: "Terms governing use of the Mantle360 website." },
      ...(legalPagesPublished ? [] : [{ name: "robots", content: "noindex" }]),
      { property: "og:title", content: "Terms of Use | Mantle360" },
      { property: "og:description", content: "Terms governing use of the Mantle360 website." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: () => <LegalPage title="Terms of Use" lead="The terms that apply when you use the Mantle360 website." sections={termsSections} />,
});
