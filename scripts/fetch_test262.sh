#!/usr/bin/env bash
# fetch_test262.sh — fetch the measured test262 revision into $JSE/test262.
# Usage: fetch_test262.sh [revision]   (default: results/test262-revision.txt)
set -euo pipefail
. "$(dirname "$0")/env.sh"
REV="${1:-$(cat "$SCRIPTS/../results/test262-revision.txt")}"
{ echo "REV=$REV"; cat <<'REMOTE'
set -euo pipefail
T="${JSE:-$HOME/develop/jsengines}/test262"
[ -d "$T/.git" ] || git init -q "$T"
git -C "$T" cat-file -e "$REV^{commit}" 2>/dev/null \
  || git -C "$T" fetch -q --depth 1 https://github.com/tc39/test262 "$REV"
git -C "$T" checkout -q "$REV"
echo "test262 @ $(git -C "$T" rev-parse HEAD), $(find "$T/test" -name '*.js' ! -name '*_FIXTURE.js' | wc -l) tests"
REMOTE
} | on_host "${REMOTE_HOST:-$BUILD_HOST}" "bash -s"
