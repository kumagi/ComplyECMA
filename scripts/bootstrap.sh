#!/usr/bin/env bash
# bootstrap.sh — create the workspace on the build host.
# Run from anywhere:  ./scripts/bootstrap.sh
set -euo pipefail

. "$(dirname "$0")/env.sh"

on_host "${REMOTE_HOST:-$BUILD_HOST}" "bash -s" <<'EOF'
set -euo pipefail
JSE="${JSE:-$HOME/develop/jsengines}"
mkdir -p "$JSE"/{bin,tools,results,work,scripts-suite}
echo "created: $JSE"
df -h "$JSE" | tail -1
EOF
