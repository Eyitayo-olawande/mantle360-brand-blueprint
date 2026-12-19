#!/usr/bin/env bash
# One-time server setup for the Mantle360 website on the shared Droplet. Run as root ON the server.
# Use deploy/droplet/provision-remote.sh from your Mac, which uploads the files and runs this.
#
# Idempotent: safe to run again (also re-applies the schema and the database grants). It only ADDS
# things (a user, a database, a service, an nginx site, a backup job). It never edits another site's nginx config, database or service.
set -euo pipefail

SRC="$(cd "$(dirname "$0")" && pwd)"
APP_USER=mantle360
APP_DIR=/var/www/mantle360-website
DB_NAME=mantle360_web
DB_ROLE=mantle360_web
ENV_FILE=/etc/mantle360-web.env
SITE=mantle360.com

[ "$(id -u)" -eq 0 ] || { echo "Run as root." >&2; exit 1; }
[ -f "$SRC/schema.sql" ] || { echo "schema.sql missing next to this script." >&2; exit 1; }

echo "1/6 system user and app directory"
id "$APP_USER" >/dev/null 2>&1 || useradd --system --no-create-home --shell /usr/sbin/nologin "$APP_USER"
mkdir -p "$APP_DIR"
chown root:"$APP_USER" "$APP_DIR"
chmod 750 "$APP_DIR"

echo "2/6 database and database role"
if [ ! -f "$ENV_FILE" ]; then
  PW="$(openssl rand -hex 24)"   # hex only, so it is safe in a URL and in SQL
  sudo -u postgres psql -v ON_ERROR_STOP=1 -q <<SQL
DO \$\$ BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = '${DB_ROLE}') THEN
    CREATE ROLE ${DB_ROLE} LOGIN PASSWORD '${PW}';
  ELSE
    ALTER ROLE ${DB_ROLE} PASSWORD '${PW}';
  END IF;
END \$\$;
SQL
  umask 077
  printf 'DATABASE_URL=postgres://%s:%s@127.0.0.1:5432/%s\n' "$DB_ROLE" "$PW" "$DB_NAME" > "$ENV_FILE"
  chown root:root "$ENV_FILE"
  chmod 600 "$ENV_FILE"
  unset PW
  echo "   wrote $ENV_FILE (root only, password not printed)"
else
  echo "   $ENV_FILE already exists, keeping its password"
fi
sudo -u postgres psql -Atqc "SELECT 1 FROM pg_database WHERE datname='${DB_NAME}'" | grep -q 1 \
  || sudo -u postgres createdb "$DB_NAME"

echo "3/6 schema and least-privilege grants"
sudo -u postgres psql -v ON_ERROR_STOP=1 -q -d "$DB_NAME" -f "$SRC/schema.sql"
sudo -u postgres psql -v ON_ERROR_STOP=1 -q -d "$DB_NAME" <<SQL
REVOKE ALL ON DATABASE ${DB_NAME} FROM PUBLIC;
GRANT CONNECT ON DATABASE ${DB_NAME} TO ${DB_ROLE};
GRANT USAGE ON SCHEMA public TO ${DB_ROLE};
-- The website only ever inserts. It cannot read stored leads, so a bug in the site cannot leak them.
GRANT INSERT ON public.demo_requests TO ${DB_ROLE};
-- After sending emails it records the outcome on the row it just inserted. Reading the id column
-- (needed to find that row) is the only read access it has.
GRANT SELECT (id) ON public.demo_requests TO ${DB_ROLE};
GRANT UPDATE (team_notified_at, acknowledged_at, email_error) ON public.demo_requests TO ${DB_ROLE};
SQL

echo "4/6 systemd service (enabled, not started until the first deploy)"
install -m 644 "$SRC/mantle360-web.service" /etc/systemd/system/mantle360-web.service
systemctl daemon-reload
systemctl enable mantle360-web >/dev/null

echo "5/6 nightly backup of the website database (14 days kept, on this server)"
install -d -m 700 /var/backups/mantle360-web
cat > /usr/local/sbin/mantle360-web-backup.sh <<'BACKUP'
#!/usr/bin/env bash
set -euo pipefail
dir=/var/backups/mantle360-web
sudo -u postgres pg_dump -Fc mantle360_web > "$dir/mantle360_web-$(date +%F).dump"
find "$dir" -name '*.dump' -mtime +14 -delete
BACKUP
chmod 700 /usr/local/sbin/mantle360-web-backup.sh
echo '17 3 * * * root /usr/local/sbin/mantle360-web-backup.sh' > /etc/cron.d/mantle360-web-backup
chmod 644 /etc/cron.d/mantle360-web-backup

echo "6/6 nginx site (tested before reload)"
# Once certbot has added HTTPS to the site file, never overwrite it: that would drop the certificate
# settings and the site would answer with another site's certificate. Re-run only on a fresh install.
if grep -q ssl_certificate "/etc/nginx/sites-available/$SITE" 2>/dev/null; then
  echo "   site file already has HTTPS from certbot, keeping it"
else
  install -m 644 "$SRC/nginx-mantle360.conf" "/etc/nginx/sites-available/$SITE"
fi
ln -sfn "/etc/nginx/sites-available/$SITE" "/etc/nginx/sites-enabled/$SITE"
if nginx -t; then
  systemctl reload nginx
else
  echo "nginx config test FAILED; removing the new site so the other sites are unaffected." >&2
  rm -f "/etc/nginx/sites-enabled/$SITE"
  exit 1
fi

echo "Done. Next: deploy the app, then run certbot once DNS resolves."
