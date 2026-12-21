#!/usr/bin/env bash
# install_all.sh — install every engine whose status is 'ready'. Runs on
# the build host. Usage: install_all.sh [engine-id ...]
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
export JSE="${JSE:-$HOME/develop/jsengines}"

if [ $# -gt 0 ]; then IDS="$*"; else
  IDS=$(python3 - "$HERE/../engines.yaml" <<'PY'
import sys, yaml
for e in yaml.safe_load(open(sys.argv[1])):
    if e.get("status") == "ready":
        print(e["id"])
PY
)
fi

for id in $IDS; do
  echo "=== $id ==="
  bash "$HERE/install_engine.sh" "$id" || echo "!!! $id failed (continuing)"
done
