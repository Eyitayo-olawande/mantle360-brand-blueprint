#!/usr/bin/env bash
# Run from your Mac, in the project folder: uploads the server setup files and runs provision.sh.
# Usage: deploy/droplet/provision-remote.sh [ssh-host]   (default host: grier-server)
set -euo pipefail

HOST="${1:-${DEPLOY_HOST:-grier-server}}"
cd "$(dirname "$0")/../.."

REMOTE_TMP=/tmp/mantle360-provision
ssh "$HOST" "rm -rf $REMOTE_TMP && mkdir -p $REMOTE_TMP"
scp -q deploy/droplet/provision.sh deploy/droplet/mantle360-web.service deploy/droplet/nginx-mantle360.conf db/schema.sql "$HOST:$REMOTE_TMP/"
ssh "$HOST" "bash $REMOTE_TMP/provision.sh; status=\$?; rm -rf $REMOTE_TMP; exit \$status"
