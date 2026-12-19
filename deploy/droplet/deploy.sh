#!/usr/bin/env bash
# Build on your Mac, upload the build, restart the service. Run from anywhere.
# Usage: deploy/droplet/deploy.sh [ssh-host]   (default host: grier-server)
#
# Building here (not on the server) keeps the shared 1 vCPU Droplet free for the other sites.
set -euo pipefail

HOST="${1:-${DEPLOY_HOST:-grier-server}}"
APP_DIR=/var/www/mantle360-website
cd "$(dirname "$0")/../.."

NITRO_PRESET=node-server bun run build
[ -f .output/server/index.mjs ] || { echo "Build produced no .output/server/index.mjs" >&2; exit 1; }

# Keep the build that is live now, so deploy/droplet/rollback.sh can restore it in seconds.
ssh "$HOST" "if [ -d $APP_DIR/.output ]; then rm -rf $APP_DIR/.output.previous && cp -a $APP_DIR/.output $APP_DIR/.output.previous; fi"
rsync -az --delete .output/ "$HOST:$APP_DIR/.output/"
ssh "$HOST" "chown -R root:mantle360 $APP_DIR/.output && chmod -R g+rX,go-w $APP_DIR/.output && systemctl restart mantle360-web && sleep 2 && systemctl is-active mantle360-web"
echo "Deployed. Check: curl -I http://127.0.0.1:3100/ on the server, or https://mantle360.com once certbot has run."
