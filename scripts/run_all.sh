#!/usr/bin/env bash
# run_all.sh — run every 'ready' engine (sequential; edit for parallel).
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
SUITE="${1:-all}"
IDS=$(python3 - "$HERE/../engines.yaml" <<'PY'
import sys, yaml
for e in yaml.safe_load(open(sys.argv[1])):
    if e.get("status") == "ready" and e.get("runner") in ("harness", "jstest"):
        print(e["id"])
PY
)
echo "engines: $IDS"
for id in $IDS; do
  bash "$HERE/run_engine.sh" "$id" "$SUITE" || echo "!!! $id failed"
done
