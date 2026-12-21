#!/usr/bin/env bash
# harvest_embedded.sh — runs on the build host (Go and Rust toolchains). go-quickjs and
# Lumen keep their JavaScript regression tests as strings in Go and Rust code.
# This runs both test suites on copies of the repositories whose eval function
# also writes down each script and its result (tools/harvest-hooks/).
#
#   harvest_embedded.sh <outdir>
#
# Then, on the host that builds the suite, with <outdir>/* and a
# revisions.json in $JSE/upstream-src/embedded and GraalJS's test directory in
# $JSE/upstream-src/graaljs/js:
#   1. node harvest_embedded.js cases ...   one file per case
#   2. measure.sh <results> <engine>:etree=<cases>   for several engines
#   3. node harvest_embedded.js suite ... corpus/embedded_alone.json
#   4. python3 harvest_graaljs.py
#   5. corpus_scan.js on the new directories, merged into scan.json
#   6. curate_enginetests.py scan.json --syntax syntax.json
set -euo pipefail
JSE="${JSE:-$HOME/develop/jsengines}"; OUT="$(mkdir -p "$1" && cd "$1" && pwd)"
HOOKS="$(cd "$(dirname "$0")/../tools/harvest-hooks" && pwd)"
W="$(mktemp -d "$JSE/work/embedded.XXXXXX")"
export LC_ALL=en_US.UTF-8 LANG=en_US.UTF-8

rsync -a --exclude bin --exclude .git "$JSE/go-quickjs/" "$W/go/"
cp "$HOOKS/goquickjs_record.go" "$W/go/ce_record.go"
rsync -a --exclude target --exclude .git "$JSE/lumen/" "$W/lumen/"
python3 - "$W" "$HOOKS/lumen_record.rs" <<'PY'
import sys
w, hook = sys.argv[1:]
p = w + "/go/quickjs.go"; s = open(p).read()
a = "\treturn r.EvalContext(context.Background(), src)\n"
assert s.count(a) == 1
open(p, "w").write(s.replace(a, "\tv, err := r.EvalContext(context.Background(), src)\n"
                                "\tceRecord(r, src, v, err)\n\treturn v, err\n"))
p = w + "/lumen/crates/lumen/src/lib.rs"; s = open(p).read()
a = "    pub fn eval(&mut self, src: &str, strict: bool) -> Result<Completion, ParseError> {\n"
assert s.count(a) == 1
open(p, "w").write(s.replace(a, a + """        let result = self.eval_ce(src, strict);
        ce_record(self as *const _ as usize, src, strict, &result);
        result
    }

    fn eval_ce(&mut self, src: &str, strict: bool) -> Result<Completion, ParseError> {
""") + open(hook).read())
PY
# Benchmarks that the repository leaves out; the tests that need them just fail.
( cd "$W/lumen" && mkdir -p v8-v7 && for f in $(grep -rhoE 'v8-v7/[a-z0-9-]+\.js' crates | sort -u); do : > "$f"; done )

# Twice, in two time zones: a case whose result changes depends on the host.
go_tests() { ( cd "$W/go" && CE_RECORD="$1" TZ="$2" GOTOOLCHAIN=local CGO_ENABLED=0 \
  "$JSE/go/bin/go" test -short -count=1 -p 6 -parallel 6 -timeout 500s . ) > "$1.log" 2>&1 || true; }
rm -f "$OUT"/{goquickjs,goquickjs-2,lumen}.jsonl
go_tests "$OUT/goquickjs.jsonl" UTC
LC_ALL=ja_JP.UTF-8 LANG=ja_JP.UTF-8 go_tests "$OUT/goquickjs-2.jsonl" Asia/Tokyo
( cd "$W/lumen" && export CARGO_PROFILE_TEST_OPT_LEVEL=1 CARGO_PROFILE_TEST_DEBUG=0 TZ=UTC
  nice cargo test -p lumen --lib --tests --no-run
  CE_RECORD="$OUT/lumen.jsonl" nice cargo test -p lumen --lib --tests --no-fail-fast -- --test-threads 10 || true
) > "$OUT/lumen.log" 2>&1
wc -l "$OUT"/*.jsonl; echo "work copies left in $W"
