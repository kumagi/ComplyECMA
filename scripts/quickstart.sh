#!/usr/bin/env bash
# quickstart.sh — measure one engine on this machine and compare with the
# published results. Everything it needs lands below $JSE.
#   JSE=$PWD/work scripts/quickstart.sh [engine=quickjs] [suite=scripts]
# Suites: scripts (a minute or so), enginetests, test262 (hours for slow engines).
set -euo pipefail
export REMOTE_HOST=localhost
. "$(dirname "$0")/env.sh"
ID="${1:-quickjs}"; SUITE="${2:-scripts}"
[ "$ID" != ekuma ] || { echo "Ekuma has no command line; see measure_ekuma.sh" >&2; exit 1; }
bash "$SCRIPTS/bootstrap.sh"
bash "$SCRIPTS/install_engine.sh" node
bash "$SCRIPTS/install_engine.sh" "$ID"
[ -f "$JSE/tools/harness-ready" ] || { bash "$SCRIPTS/setup_harness.sh"; touch "$JSE/tools/harness-ready"; }
bash "$SCRIPTS/fetch_test262.sh"
bash "$SCRIPTS/install_suites.sh"
OUT="$JSE/results/quickstart-$(date +%Y%m%d-%H%M%S)"
PARALLEL=1 THREADS="${THREADS:-4}" bash "$SCRIPTS/measure.sh" "$OUT" "$ID:$SUITE"
[ -f "$OUT/$ID.$SUITE.json" ] || exit 1
python3 "$SCRIPTS/retry_timeouts.py" "$OUT"
python3 "$SCRIPTS/compare.py" "$ID" "$SUITE" "$OUT"
