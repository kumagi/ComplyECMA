#!/usr/bin/env bash
# run_engine.sh — (re)measure one engine on one host; a thin front for
# measure.sh. Results land in $JSE/results/$RUN there; collect.sh fetches them.
# Usage: [REMOTE_HOST=host] run_engine.sh <engine-id> [test262|scripts|enginetests|all]
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/env.sh"
H="${REMOTE_HOST:-$RUN_HOST}"; RUN="${RUN:-v2}"; ID="${1:?engine id}"; S="${2:-all}"
[ "$S" = all ] && S="scripts enginetests test262"
rsync -a "$HERE" "$HERE/../corpus" "$(at_host "$H" tools/complyecma/)"
if [ "$ID" = ekuma ]; then   # Go library, own runner; scripts/test262 results need no shared harness
  on_host "$H" "J=\${JSE:-\$HOME/develop/jsengines}; bash \$J/tools/complyecma/scripts/measure_ekuma.sh \$J/results/$RUN"; exit
fi
JOBS=""; for s in $S; do JOBS="$JOBS $ID:$s"; done
on_host "$H" "J=\${JSE:-\$HOME/develop/jsengines}; PARALLEL=${PARALLEL:-1} THREADS=${THREADS:-8} bash \$J/tools/complyecma/scripts/measure.sh \$J/results/$RUN $JOBS"
