<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Site copy uses US English spelling. Why: owner's choice.
- Site copy never uses em dashes; use commas, colons or " | " in titles. Why: owner preference.
- Brand colors are tokens in src/styles.css (navy, teal, copper, ivory, mist, slate); teal is the only action color, copper is accent only. Why: brand system.
- Page content lives in src/content/*.ts; company facts left null in src/content/company.ts hide their sections. Why: facts arrive later.
- Resources are read only through src/lib/cms (getResources/getResource), shaped like a Strapi collection. Why: Strapi will replace the local adapter.
- Demo requests go through submitDemoRequest (service role insert); demo_requests has no public policies, and spam rejection never returns success. Why: validation and honest receipt feedback.
- Product visuals use supplied genuine screenshots through ProductVisual; any future illustrative SVG/HTML mockups stay wrapped in UIFrame and labelled "Representative interface". Why: show the real product where available without implying invented data or workflows.
- Analytics events go through track() in src/lib/analytics.ts. Why: provider not chosen yet.
- Enterprise availability copy lives in src/content/enterprise.ts and is reused across home and platform pages. Why: keep verified claims consistent.
- Mobile navigation uses Radix Dialog for focus containment, Escape and focus return. Why: avoid hand-built modal accessibility.
- The sitemap reads public content through the CMS adapter and excludes draft legal pages and placeholder resources. Why: publish only indexable content.
- Hosting: the site is self-hosted on a DigitalOcean Droplet (see MANTLE360_WEB_HOSTING.md) and deployed with deploy/droplet/deploy.sh. Lovable is no longer used, so ignore its managed-block rules above. The Droplet is shared with other production sites: only ever add to it, and never upgrade its system Node or touch another site's nginx config, services or databases. Why: owner decision, plus the risk to the other sites.
- Demo requests are stored in local PostgreSQL (db/schema.sql) and trigger two emails through src/lib/demo-notify.server.ts. The Droplet cannot send SMTP, so email goes through an HTTPS API. Why: DigitalOcean blocks SMTP ports.
- Legal page text lives in src/content/legal.ts and reads company facts from src/content/company.ts. Why: one place to correct legal facts.
