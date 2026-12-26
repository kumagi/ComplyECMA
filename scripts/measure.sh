#!/usr/bin/env bash
# measure.sh — runs ON a measurement host. Works through a list of
# <engine>:<suite> jobs, PARALLEL at a time, each with THREADS workers.
# Usage: PARALLEL=4 THREADS=6 measure.sh <outdir> <engine:suite> ...
#
# Finished results land in <outdir>/<engine>.<suite>.json; partial ones keep
# the suffix .part, so a killed run is never mistaken for a result.
set -uo pipefail
JSE="${JSE:-$HOME/develop/jsengines}"
export PATH="$JSE/node/bin:$JSE/jre/bin:$PATH"
# Mozilla's Date tests compute their expectations for US Pacific time.
export DOTNET_ROOT="$JSE/zoo/dotnet"
# .NET starts a dozen threads for every short run otherwise.
export DOTNET_PROCESSOR_COUNT=2 DOTNET_gcConcurrent=0
export TZ=America/Los_Angeles LANG=C.UTF-8 LC_ALL=C.UTF-8
OUT="$1"; shift
mkdir -p "$OUT" "$JSE/tools/run"
PARALLEL="${PARALLEL:-3}"; THREADS="${THREADS:-4}"; TIMEOUT="${TIMEOUT:-30000}"
# Memory limit of one job. A host with less than 24 GB (maybe also a desktop)
# shares 10 GB between its jobs, so that a runaway test cannot freeze it.
if [ -z "${MEM:-}" ]; then
  MEM=14G
  [ "$(awk '/^MemTotal/{print int($2/1048576)}' /proc/meminfo)" -ge 24 ] || MEM="$((10240 / PARALLEL))M"
fi

declare -A HOST=([duktape]=duk [jerryscript]=jerry [quickjs]=qjs [quickjsorig]=qjsorig)
declare -A BIN=([node]=node/bin/node [bun]=bun/bun [goja]=goja/bin/goja
  [quickjs]=quickjs/build/qjs [quickjsorig]=quickjs-orig/qjs [beastjs]=beastjs/beastjs
  [spidermonkey]=spidermonkey/bin/js [hermes]=hermes/build/bin/hermes
  [boa]=boa/target/release/boa [kiesel]=kiesel/zig-out/bin/kiesel [nashorn]=nashorn/jjs
  [rhino]=rhino/run.sh [nova]=nova/target/release/nova_cli [lumen]=lumen/target/release/lumen [llrt]=llrt/llrt
  [duktape]=duktape/duk [jerryscript]=jerryscript/build/bin/jerry
  [mujs]=mujs/build/release/mujs [v7]=v7/v7
  [graaljs]=graaljs/bin/js [goquickjs]=go-quickjs/bin/goquickjs-run
  [quickjsoxide]=quickjs-oxide/target/release/qjs [jillclimb]=jillclimb/bin-out/jillclimb-run)

run() {
  local id="${1%%:*}" suite="${1#*:}" out="$OUT/${1%%:*}.${1#*:}" extra=() pat
  # A core limit of one byte, not 0: only that keeps the kernel from handing every crash to
  # the system's crash reporter, which takes a second for each and one at a time.
  # dash takes one ulimit option per call. exec, so the harness timeout kills the engine itself; the limits catch
  # what it cannot: 60 s of CPU and 3 GB of memory per test. LLRT's allocator reserves
  # more address space than any data limit allows, so only the cgroup below bounds it.
  local mem='ulimit -d 3000000;' cage=()
  [ "$id" = llrt ] && mem=
  # Of the limit, SpiderMonkey's reservation for compiled code alone takes 2 GB.
  [ "$id" = spidermonkey ] && mem='ulimit -d 5000000;'
  case "$id" in brimstone|libjs) mem='ulimit -d 12000000;' ;; esac   # reserve their heap in one piece
  if systemd-run --user --scope -q true 2>/dev/null; then
    cage=(systemd-run --user --scope -q -p MemoryMax="$MEM" -p MemorySwapMax=0 -p OOMPolicy=continue)
  elif [ "$id" = llrt ]; then echo "SKIP $1 (no cgroup to bound its memory)"; return; fi
  local w="$JSE/tools/run/$id.sh" bin="$JSE/${BIN[$id]:-zoo/$id/run}"  # tools/zoo puts its builds there
  case "$id" in quickjsorig) [ -x "$bin" ] || bin="$JSE/quickjs-orig-bin/qjs" ;; esac
  [ -x "$bin" ] || { echo "SKIP $1 (no binary)"; return; }
  printf '#!/bin/sh\nulimit -t 60; %s\nunset JAVA_TOOL_OPTIONS\nexec prlimit --core=1:1 "%s" "$@"\n' "$mem" "$bin" > "$w.$$.${suite%%=*}" && chmod +x "$w.$$.${suite%%=*}" && mv "$w.$$.${suite%%=*}" "$w"
  [ "$id" = nova ] && extra+=(--host-args "eval -n")
  case "$suite" in
    test262) cd "$JSE/test262"; pat='test/**/*.js' ;;
    # one top-level directory, so that two hosts can share a slow engine
    test262@*) cd "$JSE/test262"; pat="test/${suite#*@}/**/*.js" ;;
    scripts) cd "$JSE"; pat="$JSE/scripts-suite/testdata/scripts/**/*.js"
      extra+=(--includes-dir "$JSE/scripts-suite/harness") ;;
    enginetests) cd "$JSE"; pat="$JSE/enginetests/tests/**/*.js"
      extra+=(--includes-dir "$JSE/enginetests/harness") ;;
    etree=*) cd "$JSE"; pat="${suite#etree=}/enginetests/tests/**/*.js"; out="$OUT/$id.enginetests"
      local h="${suite#etree=}/enginetests/harness"; [ -d "$h" ] || h="$JSE/enginetests/harness"
      extra+=(--includes-dir "$h") ;;
    stree=*) cd "$JSE"; pat="${suite#stree=}/testdata/scripts/**/*.js"; out="$OUT/$id.scripts"
      extra+=(--includes-dir "$JSE/scripts-suite/harness") ;;
    tree=*) cd "${suite#tree=}"; pat='test/**/*.js'; out="$OUT/$id" ;;
  esac
  echo "START $1 $(date +%H:%M:%S)"
  "${cage[@]}" nice -n 5 node --max-old-space-size=6000 "$JSE/tools/test262-harness/bin/run.js" \
    --host-type "${HOST[$id]:-$id}" --host-path "$w" --reporter json \
    --reporter-keys file,relative,result --timeout "$TIMEOUT" --threads "$THREADS" \
    --test262-dir "$JSE/test262" "${extra[@]}" "$pat" > "$out.json.part" 2> "$out.stderr.log"
  local rc=$?
  if [ $rc = 0 ] && [ "$(tail -c 2 "$out.json.part" | tr -d '[:space:]')" = "]" ]; then
    mv "$out.json.part" "$out.json"
    echo "DONE $1 $(date +%H:%M:%S) $(wc -l < "$out.json")"
  else
    echo "FAILED $1 rc=$rc $(date +%H:%M:%S) $(tail -c 200 "$out.stderr.log" | tr '\n' ' ')"
  fi
}

n=0
for job in "$@"; do
  run "$job" &
  n=$((n + 1))
  if [ "$n" -ge "$PARALLEL" ]; then wait -n; n=$((n - 1)); fi
done
wait
echo "ALL-DONE $(date +%H:%M:%S)"
