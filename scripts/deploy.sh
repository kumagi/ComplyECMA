#!/usr/bin/env bash
# deploy.sh — ship report/ to the web server ($DEPLOY_TARGET in hosts.local.sh).
#
# Prereq (one-time, needs sudo on the server):
#   sudo mkdir -p /var/www/comply-ecma
#   sudo chown "$USER" /var/www/comply-ecma
#   sudo ln -sf /etc/nginx/sites-available/comply-ecma /etc/nginx/sites-enabled/
#   sudo nginx -t && sudo systemctl reload nginx
#   sudo certbot --nginx -d comply-ecma.kumagi.com
#
# Typical publish flow:
#   scripts/collect.sh && python3 scripts/gen_report.py && scripts/deploy.sh
set -euo pipefail
. "$(dirname "$0")/env.sh"
[ -n "$DEPLOY_TARGET" ] || { echo "set DEPLOY_TARGET in scripts/hosts.local.sh" >&2; exit 1; }
cd "$SCRIPTS/.."

if [ ! -f report/index.html ]; then
  echo "report/index.html missing — run gen_report.py first" >&2
  exit 1
fi

rsync -az --delete --info=stats1 \
  report/ "$DEPLOY_TARGET"

echo "deployed -> https://comply-ecma.kumagi.com/"
