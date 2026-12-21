#!/usr/bin/env bash
# setup_harness.sh — vendor eshost + test262-harness on a host, install our
# custom agents into eshost, npm-install deps. Requires $JSE/node first.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/env.sh"
REMOTE_HOST="${REMOTE_HOST:-$BUILD_HOST}"

on_host "$REMOTE_HOST" "bash -s" <<'REMOTE'
set -euo pipefail
JSE="${JSE:-$HOME/develop/jsengines}"
export PATH="$JSE/node/bin:$PATH"
TOOLS="$JSE/tools"
mkdir -p "$TOOLS"
cd "$TOOLS"

# eshost: test262-harness@HEAD pairs with the CJS eshost v9 API (npm eshost@9),
# NOT eshost git master (v10 ESM rewrite). Pin the v9.0.0 tag.
if [ ! -d eshost/.git ]; then
  git clone --depth 1 --branch v9.0.0 https://github.com/tc39/eshost eshost
else
  git -C eshost fetch --depth 1 origin tag v9.0.0 2>/dev/null || true
  git -C eshost checkout -q v9.0.0
fi
# The harness has no recent release: pin the revision these patches fit.
HARNESS_REV=fdd44af1361b123c2c6406a5856b25a12f0c6733
if [ ! -d test262-harness/.git ]; then
  git init -q test262-harness
  git -C test262-harness fetch -q --depth 1 https://github.com/tc39/test262-harness "$HARNESS_REV"
  git -C test262-harness checkout -q FETCH_HEAD
fi

cd "$TOOLS/test262-harness"
npm install --no-audit --no-fund

# Replace registry eshost with our vendored copy (keeps custom agents).
rm -rf node_modules/eshost
cp -r "$TOOLS/eshost" node_modules/eshost

# Patch ConsoleAgent.js: MODULE_EXTENSION support for module tests.
python3 - <<'PY'
p = "node_modules/eshost/lib/ConsoleAgent.js"
s = open(p).read()
old = """    // Add the entry point source to the list of source to create."""
new = """    // ComplyECMA patch: engines may need a different extension for module tests.
    const moduleExt = this.constructor.MODULE_EXTENSION;
    if (moduleExt && (options.module || hasModuleSpecifier(code))) {
      tempfile = tempfile.replace(/\\.js$/, moduleExt);
    }

    // Add the entry point source to the list of source to create."""
assert old in s, "ConsoleAgent patch point not found"
s = s.replace(old, new, 1)
open(p, "w").write(s)
print("patched ConsoleAgent.js")
PY

# Patch test262-stream: newer test262 ships _FIXTURE files without .js
# (e.g. import-attributes/*.bin, bare _FIXTURE) which crash the compiler
# with 'Test262File: missing "contents"'.
python3 - <<'PY'
p = "node_modules/test262-stream/lib/index.js"
s = open(p).read()
old = r"const fixturePattern = /_FIXTURE\.[jJ][sS]$/;"
new = r"const fixturePattern = /_FIXTURE(\.[^/]*)?$/;"
if old not in s:
    assert new in s, "fixturePattern patch point not found"
    print("fixturePattern already patched")
else:
    s = s.replace(old, new, 1)
    open(p, "w").write(s)
    print("patched fixturePattern")
PY

# Patch test262-stream extractCopyright: the upstream regex
# /^(?:(?:\/\/.*)*) Copyright.*/ backtracks exponentially on lines like
# "////...////" containing no " Copyright" (SpiderMonkey/V8 regression
# tests), spinning the run.js main thread at 100% CPU forever — no test
# ever runs and no timeout can fire. Replace with an equivalent O(n) check:
# the line matches iff it starts with "//" and contains " Copyright" later,
# or literally starts with " Copyright".
python3 - <<'PY'
p = "node_modules/test262-stream/lib/test-file.js"
s = open(p).read()
old = """    let result = /^(?:(?:\\/\\/.*)*) Copyright.*/.exec(line);
    if (result && result[0]) {
      return result[0];
    }"""
new = """    // ComplyECMA patch: O(n) equivalent of the original regex (see
    // setup_harness.sh). The regex form hangs on "////..." lines.
    let result = null;
    if (line.startsWith("//")) {
      if (line.indexOf(" Copyright", 2) !== -1) result = [line];
    } else if (line.startsWith(" Copyright")) {
      result = [line];
    }
    if (result && result[0]) {
      return result[0];
    }"""
if "ComplyECMA patch: O(n) equivalent" in s:
    print("extractCopyright already patched")
elif old in s:
    open(p, "w").write(s.replace(old, new, 1))
    print("patched extractCopyright")
else:
    raise SystemExit("extractCopyright patch point not found")
PY

# Patch ConsoleAgent.js: cap captured stdout/stderr. Pathological tests can
# emit hundreds of MB; unbounded `stdout += str` crashes run.js on the V8
# max-string-length and writes unusable multi-hundred-MB JSON records.
# Keep the tail — error messages and stacks live at the end.
python3 - <<'PY'
p = "node_modules/eshost/lib/ConsoleAgent.js"
s = open(p).read()
old = """    this[CHILD_PROCESS].stdout.on('data', str => { stdout += str; });
    this[CHILD_PROCESS].stderr.on('data', str => { stderr += str; });"""
new = """    // ComplyECMA patch: cap captured output (see setup_harness.sh).
    const __cap = (cur, str) => {
      cur += str;
      return cur.length > 1048576 ? cur.slice(-524288) : cur;
    };
    this[CHILD_PROCESS].stdout.on('data', str => { stdout = __cap(stdout, str); });
    this[CHILD_PROCESS].stderr.on('data', str => { stderr = __cap(stderr, str); });"""
if "ComplyECMA patch: cap captured output" in s:
    print("ConsoleAgent output cap already patched")
elif old in s:
    open(p, "w").write(s.replace(old, new, 1))
    print("patched ConsoleAgent output cap")
else:
    raise SystemExit("ConsoleAgent output-cap patch point not found")
PY

# Patch agent-pool.js: a $DONE("string") failure line has no "name: message"
# shape and used to crash the whole run on destructure of null.
python3 - <<'PY'
p = "lib/agent-pool.js"
s = open(p).read()
old = """        const [
          /* ignored */,
          name,
          message
        ] = lastErrorString.match(/Test262:AsyncTestFailure:([^:]+): (.*)/);"""
new = """        // ComplyECMA patch: tolerate failure lines without "name: message".
        const __m = lastErrorString.match(/Test262:AsyncTestFailure:([^:]+): (.*)/);
        const name = __m ? __m[1] : "Error";
        const message = __m ? __m[2] : lastErrorString.replace(/^Test262:AsyncTestFailure:/, "");"""
if "ComplyECMA patch: tolerate failure lines" in s:
    print("agent-pool already patched")
elif old in s:
    open(p, "w").write(s.replace(old, new, 1))
    print("patched agent-pool.js")
else:
    raise SystemExit("agent-pool patch point not found")
PY

# Patch eshost's jsshell runtime: `$262.detachArrayBuffer` is a shorthand
# reference to a shell global that only exists in newer SpiderMonkey shells.
# mozjs-45 lacks it, so the injected runtime threw ReferenceError on every
# test. Make it conditional (throws only if a test actually calls it).
python3 - <<'PY'
p = "node_modules/eshost/runtimes/jsshell.js"
s = open(p).read()
old = "  detachArrayBuffer,\n"
new = """  detachArrayBuffer: (typeof detachArrayBuffer === "function"
    ? detachArrayBuffer
    : function () { throw new Error("$262.detachArrayBuffer unsupported by this shell"); }),
"""
if 'detachArrayBuffer: (typeof detachArrayBuffer' in s:
    print("jsshell runtime already patched")
elif old in s:
    open(p, "w").write(s.replace(old, new, 1))
    print("patched jsshell runtime detachArrayBuffer")
else:
    raise SystemExit("jsshell runtime patch point not found")

# Same file references bare `Atomics`/`SharedArrayBuffer` globals that
# pre-ES2017 shells (mozjs-45) lack -> ReferenceError on every test.
old2 = "var sabTestable = Atomics && SharedArrayBuffer && hasThreads && shellCode;"
new2 = ('var sabTestable = typeof Atomics !== "undefined" && '
        'typeof SharedArrayBuffer !== "undefined" && hasThreads && shellCode;')
s = open(p).read()
if new2 in s:
    print("jsshell Atomics guard already patched")
elif old2 in s:
    open(p, "w").write(s.replace(old2, new2, 1))
    print("patched jsshell runtime Atomics guard")
else:
    raise SystemExit("jsshell Atomics patch point not found")
PY

echo "harness ready at $TOOLS/test262-harness/bin/run.js"
REMOTE

# Agents last: install_agents.sh also patches ConsoleAgent.js.
bash "$HERE/install_agents.sh" "$REMOTE_HOST"
