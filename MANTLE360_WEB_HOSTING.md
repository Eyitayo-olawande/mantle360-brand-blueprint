# Mantle360 website: hosting on the DigitalOcean Droplet

Status: **live** at https://mantle360.com since 2026-12-19. The demo form saves requests; emails need the setup in section 8 before they are sent. Updated 2026-12-19.
This replaces the earlier App Platform plan: the domain points at an existing Droplet (`134.209.27.242`), so the site runs there.

## 1. What is being hosted

- TanStack Start (React 19) app built with Vite and Nitro. It is **server-rendered**, so it needs Node. It cannot be uploaded as static files.
- One stateful feature: the demo request form, which inserts a row into Postgres (`db/schema.sql`).
- Build: `NITRO_PRESET=node-server bun run build`, which writes a self-contained `.output/`. Start with `node .output/server/index.mjs`.

## 2. The server (inspected read-only on 2026-12-19)

A **shared production Droplet** (Ubuntu 24.04, 1 vCPU, about 1.9 GiB RAM with 1.2 GiB free, 1 GiB swap, 38 GB free disk, Node 20.20.2, nginx 1.24, certbot, PostgreSQL 16, UFW allowing SSH and nginx only).

It already serves, through nginx with one Let's Encrypt certificate each:

| Site | Backend |
|---|---|
| `griermuseum.org`, `cms.griermuseum.org` | Strapi on :1337 (plus a webhook on :9000) |
| `shares.sunuassurancesnigeria.com` | Node app on :3000 (`sunu-rights.service`) |
| `sununigeria.mantle360.com` | Institutional Knowledge Platform, Next.js on :4000 |

Local Postgres already holds `mantle_control` and `mantle_tenant_sunu`. Ports 3000, 4000, 1337 and 9000 are in use, so the website uses **3100**.

**Rule for this work: only add. Never edit another site's nginx file, database, service or certificate.**

## 3. Architecture

```
Visitors -> mantle360.com -> nginx (:80/:443, certbot TLS) -> 127.0.0.1:3100 (systemd service, user mantle360)
                                                                     |
                                                                     +-> local Postgres, database mantle360_web
```

| Piece | Value |
|---|---|
| App directory | `/var/www/mantle360-website/.output` |
| Service | `mantle360-web.service`, runs as the unprivileged `mantle360` user |
| Port | 3100, bound to localhost only |
| Secrets | `/etc/mantle360-web.env` (`DATABASE_URL`), root-only, mode 600, never in git |
| Database | `mantle360_web`, role `mantle360_web` with `INSERT` only on `demo_requests` |
| nginx site | `/etc/nginx/sites-available/mantle360.com` |
| Backups | nightly `pg_dump`, 14 days kept in `/var/backups/mantle360-web` |

Design choices:
- **Insert-only database role.** The website can store demo requests but cannot read them back, so a bug in the site cannot leak leads. Read them as an admin with `sudo -u postgres psql -d mantle360_web`.
- **Build on your Mac, not the server.** A build on a shared 1 vCPU box could slow the other sites.
- **nginx overwrites `X-Forwarded-For` and clears `do-connecting-ip` and `cf-connecting-ip`.** The form's rate limit trusts those headers, and on a Droplet a visitor could otherwise forge them to dodge it.
- **TLS to Postgres is skipped only for localhost.** `src/lib/db-ssl.ts` still requires TLS for any remote database.

## 4. Files in this repo

| File | Purpose |
|---|---|
| `deploy/droplet/provision-remote.sh` | Run from your Mac: uploads the setup files and runs `provision.sh` |
| `deploy/droplet/provision.sh` | One-time, idempotent server setup (user, database, service, backups, nginx site) |
| `deploy/droplet/mantle360-web.service` | systemd unit |
| `deploy/droplet/nginx-mantle360.conf` | nginx site, HTTP only until certbot adds HTTPS |
| `deploy/droplet/deploy.sh` | Build locally, rsync `.output/`, restart the service |
| `db/schema.sql` | The `demo_requests` table |

`provision.sh` tests nginx before reloading and removes the new site again if the test fails, so the other sites stay up.

## 5. Order of work

1. **DNS in Namecheap** (Advanced DNS): `A @ -> 134.209.27.242` and `CNAME www -> mantle360.com.`. Leave the five MX records and the SPF TXT record, which are Namecheap email forwarding for `demo@mantle360.com`. Keep the nameservers on Namecheap BasicDNS. *Status 2026-12-19: not yet live; Namecheap's servers returned nothing for `@` or `www`, so the records were probably unsaved.*
2. `deploy/droplet/provision-remote.sh`
3. `deploy/droplet/deploy.sh`
4. Check on the server: `curl -sI http://127.0.0.1:3100/` and `journalctl -u mantle360-web -n 30`.
5. Once DNS resolves: `certbot --nginx -d mantle360.com -d www.mantle360.com --redirect` on the server.
6. Redirect `www` to the bare domain. Add this inside the new HTTPS server block that certbot wrote, as the first line after `server_name`:
   `if ($host = www.mantle360.com) { return 301 https://mantle360.com$request_uri; }`
   Then `nginx -t && systemctl reload nginx`.
7. Test the form once and confirm a row exists:
   `sudo -u postgres psql -d mantle360_web -c "select created_at, work_email from demo_requests order by created_at desc limit 3"`

## 6. Decisions made and remaining risks

Decided:
- **Lovable is no longer used.** GitHub is the only source of truth, and the site is deployed with `deploy/droplet/deploy.sh`. Lovable's old edits can no longer overwrite the Postgres code.
- **Database:** local PostgreSQL on the Droplet (not Managed Postgres).
- **Email:** no SMTP from the Droplet (ports 25, 465 and 587 are blocked there). `demo@mantle360.com` becomes a real cPanel mailbox, and the website's automatic emails go out through an HTTPS email API. See section 8.
- **Node 20 stays on the server for now.** The website runs on it (tested on 20.20.2), and the server also runs the Grier Museum Strapi CMS, the SUNU app and the Institutional Knowledge Platform. Upgrading the system Node could break any of them. Do not upgrade it unless each of those apps has been tested on the new version first, ideally on a copy of the server. If Node 22 is ever wanted for this site alone, install it side by side and point only `mantle360-web.service` at it.

Still open:
- **Backups are on the same server.** A nightly dump protects against mistakes, not against losing the Droplet. Consider DigitalOcean Droplet backups or copying dumps elsewhere. No backup of the other sites' databases was seen during inspection.
- **Shared resources.** One vCPU and about 1.2 GiB free. Watch `free -h` after launch.
- **Legal pages are drafts.** `/privacy` and `/terms` have full text (`src/content/legal.ts`) written from what the site actually does. They are not legal advice and should be reviewed by a lawyer. They stay `noindex` and out of the sitemap until `legalName` is set in `src/content/company.ts`. Confirm these assumptions: the Nigerian governing law, the 24-month retention period for demo requests, the legal entity name and address, and whether registration with the Nigeria Data Protection Commission applies.
- **Security headers cover pages, not static files. No Content-Security-Policy yet** (needs per-request nonces).
- **The rate limit is in memory** and applies per process. Fine for one instance.
- **Fonts load from Google Fonts** (the privacy policy discloses this), and there is no `og:image`, canonical link or structured data yet.
- **Old Lovable Cloud demo requests** stay in Lovable Cloud. Export them before that backend is switched off.

## 7. Rollback

- Site only: `rm /etc/nginx/sites-enabled/mantle360.com && nginx -t && systemctl reload nginx`. The other sites are unaffected.
- Full removal: also `systemctl disable --now mantle360-web`, remove the unit, `/etc/cron.d/mantle360-web-backup`, `/etc/mantle360-web.env` and `/var/www/mantle360-website`, then drop the `mantle360_web` database and role. Never touch the other sites' files.

## 8. Email

What the code does after a demo request is saved (`src/lib/demo-notify.server.ts`):
1. Sends a **notification** to `demo@mantle360.com`, with the requester's address as Reply-To.
2. Sends an **automatic reply** to the visitor, with `demo@mantle360.com` as Reply-To. It contains only fixed wording, their first name and choices from fixed lists, never free text they typed.
3. Records the outcome on the request's row: `team_notified_at`, `acknowledged_at` and `email_error`. A failed email never loses the request.

Until `RESEND_API_KEY` is set, requests are still saved and the row shows `email_error = "Email is not configured ..."`.

### 8a. Make `demo@mantle360.com` a real cPanel mailbox

Today the five `eforward` MX records and the SPF record belong to Namecheap Email Forwarding. An MX record only controls where mail **sent to** `@mantle360.com` is delivered, so pointing it at your cPanel host gives `demo@` a real mailbox. It does not affect the website.

1. **In cPanel, add the domain** if it is not there yet: Domains, Create A New Domain, `mantle360.com`. Use a separate document root, because the website is not hosted there. Then Email Accounts, Create, `demo@mantle360.com`. Set a strong password and open the mailbox in Webmail once to confirm it works.
2. **Read the records cPanel wants.** Open Email Deliverability for `mantle360.com` (or ask your host). Note the **MX** record, the **A record** its mail host needs (often `mail.mantle360.com` pointing at the server IP), the **SPF** TXT value, and the **DKIM** TXT record. cPanel lists them because it cannot publish them while DNS is at Namecheap.
3. **Lower the risk before switching.** Note where Namecheap forwards `demo@` today. Lower the TTL on the MX records to 5 minutes the day before if you can.
4. **In Namecheap, Domain List, Manage, Advanced DNS:**
   - In **Mail Settings**, change **Email Forwarding** to **Custom MX**. This is required, because the forwarding option controls the five `eforward` MX records.
   - Remove the five `eforward` MX records, which Custom MX does for you, and add the cPanel **MX** record from step 2.
   - Add the **A record** for the mail host if cPanel asks for one.
   - **Replace** the existing SPF TXT record (`v=spf1 include:spf.efwd.registrar-servers.com ~all`) with the cPanel SPF value. A domain may have only **one** SPF record, so edit it, do not add a second.
   - Add the cPanel **DKIM** TXT record.
   - Keep the nameservers on Namecheap BasicDNS, and keep the website records (`A @`, `CNAME www`, `A sununigeria`) untouched.
5. **Add a DMARC record**, for example `TXT _dmarc` with `v=DMARC1; p=none; rua=mailto:demo@mantle360.com`. Tighten `p=none` later once reports look clean.
6. **Test.** After a few minutes: send mail from a different account (such as Gmail) to `demo@mantle360.com` and confirm it arrives in cPanel Webmail. Reply to it, and confirm the reply arrives and does not land in spam.

If mail stops working, switch Mail Settings back to Email Forwarding and the old `eforward` records return.

Mail sent while the records change may be delayed. Do the switch at a quiet time.

### 8b. Send the website's automatic emails (Resend)

The website sends through [Resend](https://resend.com/docs/api-reference/emails/send-email)'s HTTPS API. It uses `reply_to` and an `Idempotency-Key` header so a retry cannot send a duplicate. Resend sends from a domain you own, so the domain must be verified, which needs DNS records at Namecheap.

1. Create a Resend account and add the **subdomain** `mail.mantle360.com` (Domains, Add Domain), not the root domain. Pick Ireland (the nearest to London) and leave receiving off. A subdomain keeps website email separate from people's mail: a spam complaint about one cannot hurt the other, and the root MX stays free for cPanel. Mail is sent from `demo@mail.mantle360.com` with Reply-To `demo@mantle360.com`.
2. Add the DNS records Resend shows, in Namecheap Advanced DNS. For `mail.mantle360.com` they are a DKIM TXT on `resend._domainkey.mail`, CNAMEs on `rsend.mail` (`rsend-euw1.forge.rmta.net`) and `send.mail` (`send.forge.rmta.net`), and a TXT on `_dmarc` (`v=DMARC1; p=none;`). In Namecheap the Host is the part before `.mantle360.com`. None of them touch the root MX or SPF, so cPanel mail is unaffected. Do **not** switch on Resend receiving for the root domain: it adds an MX at the root that would take over mail for `demo@mantle360.com`.
3. When the domain shows Verified, create an API key with Sending access, restricted to `mail.mantle360.com`.
4. Put the key on the server without typing it into a chat or shell history:
   ```bash
   ssh -t grier-server 'read -rs -p "Resend API key: " k; echo; printf "RESEND_API_KEY=%s\n" "$k" >> /etc/mantle360-web.env && systemctl restart mantle360-web'
   ```
   Optional settings in the same file: `EMAIL_FROM` (default `Mantle360 <demo@mail.mantle360.com>`) and `DEMO_NOTIFY_TO` (default `demo@mantle360.com`).
5. Submit a test request on the live form. Confirm the notification reaches the cPanel mailbox and the automatic reply reaches the test address (check spam too). Then check the row:
   ```bash
   ssh grier-server "sudo -u postgres psql -d mantle360_web -c \"select created_at, team_notified_at, acknowledged_at, email_error from demo_requests order by created_at desc limit 5\""
   ```
6. Delete the test row afterward.

"Accepted" in the database means Resend accepted the message. Bounces and complaints appear in the Resend dashboard. To list requests whose emails did not go out:
```sql
select id, created_at, work_email, email_error from demo_requests
where team_notified_at is null or acknowledged_at is null order by created_at;
```

### 8c. Roll out the schema change

The new status columns and grants are applied by re-running the setup script, which is safe to repeat, followed by a deploy:
```bash
deploy/droplet/provision-remote.sh
deploy/droplet/deploy.sh
```

## 9. Analytics and compression

**Analytics.** The site counts page views and button clicks itself. There is no third party, no cookie and nothing stored in the browser. The browser sends each event to `/api/event` (`src/routes/api/event.ts`), which accepts only a fixed list of events and writes one JSON line to the service log. A line holds the event name, the page path, optionally the referring website and a few short labels. It holds no IP address, user agent or identifier, and visitors who send Do Not Track or Global Privacy Control are not counted. The privacy policy in `src/content/legal.ts` says this.

To read the numbers, run this on the Droplet (read-only):
```bash
ssh grier-server 'bash -s 30' < deploy/droplet/analytics-report.sh
```
The argument is the number of days. The journal's retention limits how far back it can go. To use a hosted provider later, change `track()` in `src/lib/analytics.ts` and update the privacy policy first.

**Compression.** nginx only compresses `text/html` by default, so the JavaScript and CSS were sent uncompressed. `deploy/droplet/nginx-mantle360.conf` now sets `gzip_types` for this site only. `provision.sh` does not overwrite an nginx file that already has a certificate, so on the live server add the same `gzip_*` lines inside the HTTPS `server` block of `/etc/nginx/sites-available/mantle360.com` by hand, run `nginx -t`, and then `systemctl reload nginx`. Do not edit `/etc/nginx/nginx.conf`: other sites share it.
