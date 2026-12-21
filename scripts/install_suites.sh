#!/usr/bin/env bash
# install_suites.sh — put the curated suites of this repository where the harness
# looks for them ($JSE/enginetests, $JSE/scripts-suite). No need to rebuild them.
set -euo pipefail
. "$(dirname "$0")/env.sh"
H="${REMOTE_HOST:-$BUILD_HOST}"; ROOT="$SCRIPTS/.."
on_host "$H" 'mkdir -p "${JSE:-$HOME/develop/jsengines}"/{enginetests,scripts-suite/testdata/scripts,scripts-suite/harness}'
rsync -a --delete "$ROOT/suite-src/enginetests/tests" "$ROOT/suite-src/enginetests/harness" "$(at_host "$H" enginetests/)"
rsync -a --delete "$ROOT/suite-src/scripts/" "$(at_host "$H" scripts-suite/testdata/scripts/)"
rsync -a --delete "$ROOT/corpus/scripts-harness/" "$(at_host "$H" scripts-suite/harness/)"
echo "suites installed on $H"
