import { createFileRoute } from "@tanstack/react-router";
import { capabilities } from "@/content/capabilities";
import { industries } from "@/content/industries";
import { getResources } from "@/lib/cms";
import { legalPagesPublished } from "@/content/legal";

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const origin = new URL(request.url).origin;
        const resources = await getResources();
        const paths = ["/", "/platform", "/solutions", "/resources", "/about", "/readiness", "/demo",
          ...(legalPagesPublished ? ["/privacy", "/terms"] : []),
          ...capabilities.map((c) => `/platform/${c.id}`),
          ...industries.map((i) => `/solutions/${i.slug}`),
          ...resources.filter((r) => !r.placeholder).map((r) => `/resources/${r.slug}`),
        ];
        const escape = (value: string) => value.replace(/[<>&"']/g, (char) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&apos;" }[char] ?? char));
        const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map((path) => `\n  <url><loc>${escape(`${origin}${path}`)}</loc></url>`).join("")}\n</urlset>`;
        return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" } });
      },
    },
  },
});