#!/usr/bin/env bash
# measure_ekuma.sh — runs on the build host. ekuma has no CLI, so it uses its own
# runner (go test) for every suite. enginetests go in one batch per source, which
# keeps a pathological test from taking the whole run down.
# Usage: GOMAXPROCS=4 measure_ekuma.sh <outdir> [test262|scripts|enginetests|enginetests/<source> ...]
set -uo pipefail
JSE="${JSE:-$HOME/develop/jsengines}"; export PATH="$JSE/go/bin:$PATH" TZ=America/Los_Angeles
OUT="$1"; shift
[ $# -gt 0 ] || set -- scripts enginetests test262
mkdir -p "$OUT"; cd "$JSE/ekuma" || exit 1

manifest() { (cd "$1" && find "$2" -name '*.js' ! -name '*_FIXTURE.js' | sed 's|^\./||' | LC_ALL=C sort) > "$OUT/ekuma.$3.all.txt"; }

suite() { # suite <name> <log> <go test options>: its failures, once the run has ended
  local n="$1" log="$OUT/$2"; shift 2
  nice -n 5 go test -count=1 -v -timeout=3h -run '^TestTest262$' "$@" -test262.report="$OUT/ekuma.$n.part" . > "$log.now" 2>&1
  local rc=$?
  cat "$log.now" >> "$log"
  if grep -q "test262 suite\|test262: .* tests pass" "$log.now" && [ -f "$OUT/ekuma.$n.part" ]; then
    mv "$OUT/ekuma.$n.part" "$OUT/ekuma.$n.failures.txt"
  fi
  mv "$log.now" "$OUT/last.txt"
  echo "$n rc=$rc $(date +%H:%M:%S) failures: $(wc -l < "$OUT/ekuma.$n.failures.txt" 2>/dev/null)"
}

for s in "$@"; do
  case "$s" in
    test262)
      manifest "$JSE/test262" test test262
      EKUMA_TEST262="$JSE/test262" suite test262 ekuma.test262.log ;;
    scripts)      # upstream's own copy; gen_report.py leaves out what the suite excludes
      manifest testdata/scripts . scripts
      nice -n 5 go test -count=1 -v -timeout=1h -run '^TestScripts$' . > "$OUT/ekuma.scripts.log" 2>&1
      echo "scripts rc=$? $(date +%H:%M:%S) passed: $(grep -c -- '--- PASS: TestScripts/' "$OUT/ekuma.scripts.log")" ;;
    enginetests|enginetests/*)
      manifest "$JSE/enginetests/tests" . enginetests
      one="${s#enginetests}"; one="${one#/}"
      for d in ${one:-$(ls "$JSE/enginetests/tests")}; do
        EKUMA_TEST262="$JSE/enginetests" suite "enginetests.$d" ekuma.enginetests.log \
          -test262.dir=tests -test262.filter="tests/$d/"
      done ;;
    *) echo "unknown suite: $s" >&2; exit 1 ;;
  esac
done
echo EKUMA-DONE
