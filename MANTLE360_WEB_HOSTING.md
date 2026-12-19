# Mantle360 website: hosting on DigitalOcean

Status: draft plan, written 2026-12-19. Nothing here has been deployed yet.
Items marked **(verify)** came from search results that conflicted or from third-party sources.

## 1. What is being hosted

- TanStack Start (React 19) app built with Vite and Nitro. It is **server-rendered**, so the host must run Node. It cannot be uploaded as static files.
- The only stateful feature is the demo request form, which inserts a row into Postgres (`db/schema.sql`).
- Package manager is Bun (`bun.lock`, `bunfig.toml` with a 24-hour package-age guard).
- Production build: `NITRO_PRESET=node-server bun run build`, which writes `.output/`. Start it with `node .output/server/index.mjs`. Tested locally on 2026-12-18: pages, sitemap and product images all returned 200.

## 2. Recommended architecture

```
Visitors -> mantle360.com (DNS) -> App Platform web service (Node 22) -> Managed PostgreSQL
                                        |                                   (trusted source: the app)
                                        +-- GitHub repo, auto-deploy on push
```

| Piece | Choice | Why |
|---|---|---|
| App | DigitalOcean App Platform, one web service | HTTPS, domain, GitHub deploys, no server upkeep |
| Database | Managed PostgreSQL | Chosen by the owner for demo requests |
| Source | GitHub repo `Eyitayo-olawande/mantle360-brand-blueprint` | Already connected to Lovable |

Alternative: a Droplet with Node 22, pm2 and nginx. Cheaper, but you patch the server and renew TLS yourself. Not recommended for a marketing site.

## 3. Cost (verify before committing)

Prices below come from DigitalOcean's docs and third-party pages found on 2026-12-19. The sources disagreed in places, so confirm on the live pricing pages.

| Item | Approx. monthly | Notes |
|---|---|---|
| App Platform web service, shared CPU | $5 (512 MiB) to $12 (1 GiB) | [App Platform pricing](https://docs.digitalocean.com/products/app-platform/details/pricing/) lists $5, $10, $12 and $25 tiers. Server-rendered React in 512 MiB may be tight, so start at 1 GiB. |
| Managed PostgreSQL, smallest node | about $15 (third-party) | [PostgreSQL pricing](https://docs.digitalocean.com/products/databases/postgresql/details/pricing/) defers to a separate page. A [Bytebase comparison](https://www.bytebase.com/blog/postgres-hosting-options-pricing-comparison/) lists $15 for 1 vCPU, 1 GiB, 10 GB. |
| Bandwidth | included allowance, then about $0.02 per GiB | Plenty for a marketing site |
| **Rough total** | **about $20 to $30** | |

## 4. Build and run settings

App Platform detects Bun from `bun.lock` and installs Node alongside it. Per the [Bun buildpack docs](https://docs.digitalocean.com/products/app-platform/reference/buildpacks/bun/) and [Node.js buildpack docs](https://docs.digitalocean.com/products/app-platform/reference/buildpacks/nodejs), Node 22.x is the default and `BUN_VERSION` can pin Bun.

| Setting | Value |
|---|---|
| Source branch | see section 6 (branch decision) |
| Build command | `bun run build` |
| Run command | `node .output/server/index.mjs` |
| HTTP port | leave at the platform default and confirm the app listens on `PORT` **(verify)** |
| Instance size | 1 GiB shared CPU to start |

Draft app spec (not yet tested on DigitalOcean **(verify)**):

```yaml
name: mantle360-website
region: lon            # choose the region closest to your visitors and the database
services:
  - name: web
    github:
      repo: Eyitayo-olawande/mantle360-brand-blueprint
      branch: digitalocean-postgres
      deploy_on_push: true
    build_command: bun run build
    run_command: node .output/server/index.mjs
    instance_size_slug: apps-s-1vcpu-1gb
    instance_count: 1
    envs:
      - key: NITRO_PRESET
        value: node-server
        scope: BUILD_TIME
      - key: FRAME_PROTECTION
        value: "on"
        scope: RUN_TIME
      - key: DATABASE_URL
        value: ${mantle360-db.DATABASE_URL}
        scope: RUN_TIME
        type: SECRET
databases:
  - name: mantle360-db
    engine: PG
    production: false   # true for a managed cluster; false is the cheaper dev database
```

Notes:
- `NITRO_PRESET=node-server` must be set at **build time**. Without it the build targets Cloudflare, which is the default in `vite.config.ts`.
- `FRAME_PROTECTION=on` stops other sites framing the website. It is opt-in so Lovable's iframe preview keeps working.
- `DATABASE_URL` must be a secret. The app requires TLS (`ssl: "require"`).

## 5. Database setup

1. Create the Postgres cluster in the same region as the app.
2. Add the app to the cluster's **Trusted Sources**. Add your own IP too if you run the schema from your Mac.
3. Run `db/schema.sql` once. It uses `CREATE TABLE IF NOT EXISTS`, so repeating it is safe.
4. Submit a test demo request on the live site and confirm a row appears.
5. Turn on backups and check the retention period.

The current code connects with TLS but does not verify DigitalOcean's certificate authority. Adding the cluster's CA certificate would tighten this.

## 6. Decisions needed

1. **Which branch deploys.** Work lives on `digitalocean-postgres`. Lovable pushes to `main`. If DigitalOcean deploys `main`, every Lovable edit goes live automatically. If the Postgres change is not merged into `main`, that edit would deploy the old Supabase code and the form would stop saving. Choose one:
   - Merge `digitalocean-postgres` into `main`, and tell Lovable the form now saves to your own Postgres.
   - Stop editing in Lovable and treat GitHub as the only source.
2. **Staging.** Deploy from a branch first and check it on the `.ondigitalocean.app` address before pointing the domain at it.
3. **Who is notified of demo requests.** Rows go into Postgres silently. Add an email alert to `demo@mantle360.com`, or build a small admin view.

## 7. Domain cutover

The domain is currently managed alongside cPanel hosting, which probably also handles **email**.

- Add `mantle360.com` and `www` in the App Platform Domains tab, then create the records it shows (typically a CNAME or A record).
- **Do not move the whole domain's nameservers** to DigitalOcean unless every existing record, especially MX, SPF, DKIM and DMARC, is copied first. Otherwise email stops working. Changing only the website records at the current DNS host is safer.
- Lower the TTL a day ahead so a rollback is quick.
- Keep the old site live until the new one passes the checklist below.

## 8. Pre-launch checklist

- [ ] `db/schema.sql` applied and a test request stored
- [ ] All product screenshots load (they are served from `public/images/product`)
- [ ] Response headers present (`curl -I https://mantle360.com/`)
- [ ] Demo form rate limit works (sixth rapid submission is refused)
- [ ] Real Privacy Policy and Terms text added (currently placeholders marked `noindex`)
- [ ] Analytics provider chosen, if wanted
- [ ] Share image (`og:image`), canonical link and structured data added
- [ ] Fonts self-hosted (currently loaded from Google Fonts)
- [ ] Email alert for new demo requests
- [ ] Old Lovable Cloud demo requests exported before that backend is switched off

## 9. Known limits and risks

- The rate limit counts per running instance in memory. It is fine for one container. Several instances would need a shared store.
- There is no Content-Security-Policy yet, because it needs per-request nonces.
- Static files such as images do not carry the security headers. Pages do.
- `src/start.ts` and `src/integrations/supabase/*` still reference Supabase. They are inert but are Lovable-generated files and were left alone.
- Lovable's sync can overwrite local changes to files it manages. See `AGENTS.md`.

## 10. Sources

- [App Platform pricing](https://docs.digitalocean.com/products/app-platform/details/pricing/)
- [Managed PostgreSQL pricing](https://docs.digitalocean.com/products/databases/postgresql/details/pricing/)
- [Bun buildpack on App Platform](https://docs.digitalocean.com/products/app-platform/reference/buildpacks/bun/)
- [Node.js buildpack on App Platform](https://docs.digitalocean.com/products/app-platform/reference/buildpacks/nodejs)
