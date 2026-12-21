#!/usr/bin/env bash
# measure_ekuma.sh — runs on the build host. ekuma has no CLI, so it uses its own
# test262 runner (go test), pointed at enginetests. One batch per source keeps
# a pathological test from taking the whole run down.
# Usage: GOMAXPROCS=4 measure_ekuma.sh <outdir> [source ...]
set -uo pipefail
JSE="${JSE:-$HOME/develop/jsengines}"; export PATH="$JSE/go/bin:$PATH" TZ=America/Los_Angeles
OUT="$1"; shift
[ $# -gt 0 ] || set -- $(ls "$JSE/enginetests/tests")
mkdir -p "$OUT"; cd "$JSE/ekuma"
( cd "$JSE/enginetests/tests" && find . -name '*.js' ! -name '*_FIXTURE.js' | sed 's|^\./||' | sort ) > "$OUT/ekuma.enginetests.all.txt"
for s in "$@"; do
  s="${s%/}"; rm -f "$OUT/ekuma.enginetests.$s.failures.txt"
  EKUMA_TEST262="$JSE/enginetests" nice -n 5 go test -count=1 -v -timeout=3h -run '^TestTest262$' \
    -test262.dir=tests -test262.filter="tests/$s/" \
    -test262.report="$OUT/ekuma.enginetests.$s.part" . >> "$OUT/ekuma.enginetests.log" 2>&1
  rc=$?
  if grep -q "test262 suite" "$OUT/ekuma.enginetests.log" && [ -f "$OUT/ekuma.enginetests.$s.part" ]; then
    mv "$OUT/ekuma.enginetests.$s.part" "$OUT/ekuma.enginetests.$s.failures.txt"
  fi
  echo "$s rc=$rc $(date +%H:%M:%S) failures: $(wc -l < "$OUT/ekuma.enginetests.$s.failures.txt" 2>/dev/null)"
done
