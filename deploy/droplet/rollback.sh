#!/usr/bin/env bash
# Restore the build that was live before the last deploy. Run from anywhere.
# Usage: deploy/droplet/rollback.sh [ssh-host]   (default host: grier-server)
# Rolls back website files only. It does not change the database or the other sites.
set -euo pipefail

HOST="${1:-${DEPLOY_HOST:-grier-server}}"
APP_DIR=/var/www/mantle360-website

ssh "$HOST" "set -e
[ -d $APP_DIR/.output.previous ] || { echo 'No previous build to restore.' >&2; exit 1; }
rm -rf $APP_DIR/.output.rolled-back
mv $APP_DIR/.output $APP_DIR/.output.rolled-back
mv $APP_DIR/.output.previous $APP_DIR/.output
systemctl restart mantle360-web
sleep 2
systemctl is-active mantle360-web"
echo "Rolled back. The build that was removed is kept on the server as .output.rolled-back."
