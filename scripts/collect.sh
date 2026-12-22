#!/usr/bin/env bash
# collect.sh — pull a finished sweep ($JSE/results/<run>) from the measurement
# hosts into results/raw, with the suites it ran.
# Usage: collect.sh [run]      (default: v2)
#
# measure.sh only drops the .part suffix from complete runs, so whatever
# arrives as .json is whole. An engine split by directory
# (<id>.test262@<dir>.json) is joined here.
set -euo pipefail
. "$(dirname "$0")/env.sh"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"; RUN="${1:-v2}"
RAW="$ROOT/results/raw"; IN="$ROOT/results/incoming-$RUN"
mkdir -p "$RAW" "$IN" "$ROOT/suite-src/enginetests"
for h in $MEASURE_HOSTS; do
  rsync -az --timeout=120 --include='*.json' --include='*.txt' --include='*.log' --exclude='*' \
    "$(at_host "$h" "results/$RUN/")" "$IN/$h/" && echo "collected $h"
done
python3 - "$IN" "$RAW" <<'PY'
import glob, json, os, re, shutil, sys
src, raw = sys.argv[1:]
parts = {}
for f in glob.glob(src + "/*/*.json"):      # a run of a few tests must not replace a full one
    old = os.path.join(raw, os.path.basename(f))
    if ".retry." not in f and os.path.exists(old) and os.path.getsize(f) < os.path.getsize(old) / 2:
        sys.exit(f"{f} is much smaller than {old}: nothing copied. For one source's tests use merge_source.py.")
for f in glob.glob(src + "/*/*"):
    n = os.path.basename(f)
    m = re.match(r"(.+)\.test262@([\w-]+)((?:\.retry)?\.json)$", n)
    if m:
        parts.setdefault(m.group(1) + ".test262" + m.group(3), []).append(f)
    elif n.endswith(".json") or n.startswith("ekuma."):
        shutil.copy2(f, os.path.join(raw, n))
for n, fs in parts.items():
    rows = [r for f in fs for r in json.load(open(f))]
    json.dump(rows, open(os.path.join(raw, n), "w"))
    print("joined", n, len(fs), "parts", len(rows), "records")
PY
J="$(at_host "$SUITE_HOST" .)"   # any host with the current suites will do
rsync -az --delete "$J/enginetests/tests" "$J/enginetests/harness" "$ROOT/suite-src/enginetests/"
rsync -az --delete "$J/scripts-suite/testdata/scripts/" "$ROOT/suite-src/scripts/"
mkdir -p "$ROOT/suite-src/test262"
rsync -az --delete --include=/test --include=/test/** --include=/LICENSE --exclude='*' "$J/test262/" "$ROOT/suite-src/test262/"
rsync -az "$J/enginetests/excluded.json" "$ROOT/results/excluded.enginetests.json"
rsync -az "$J/scripts-suite/excluded.json" "$ROOT/results/excluded.scripts.json"
ls "$RAW"/*.json | wc -l
