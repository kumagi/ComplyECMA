#!/usr/bin/env python3
"""harvest_enginetests.py — build $JSE/enginetests-raw/ from the comparison engines'
own regression/pathological JS test suites, converted to test262-harness format.

Runs on the build host (repos live under $JSE). Output:
  $JSE/enginetests-raw/tests/<source>/<relpath>.js   converted tests (front-matter prepended)
  $JSE/enginetests-raw/harness/<shim>.js             assert/output shims
  $JSE/enginetests-raw/SOURCES.md                    provenance + license table
  $JSE/enginetests-raw/licenses/<source>.txt         upstream license texts

Every converted file keeps its original bytes verbatim below a prepended
/*--- ... ---*/ front-matter block, so upstream license headers stay intact.
"""
import json
import os
import re
import shutil
import subprocess
import sys

JSE = os.path.expanduser(os.environ.get("JSE", "~/develop/jsengines"))
OUT = os.path.join(JSE, "enginetests-raw")  # curate_enginetests.py builds enginetests/
TESTS = os.path.join(OUT, "tests")
HARNESS = os.path.join(OUT, "harness")
LICENSES = os.path.join(OUT, "licenses")

MODULE_RE = re.compile(
    r'^\s*(?:import\s+(?!\()|import\s*["\']|export\s+(?!\())', re.M)

SM_TEST_DIRS = [
    "ecma", "ecma_2", "ecma_3", "ecma_3_1", "ecma_5", "ecma_6", "ecma_7",
    "js1_1", "js1_2", "js1_3", "js1_4", "js1_5", "js1_6", "js1_7",
    "js1_8", "js1_8_1", "js1_8_5",
]
SM_EXCLUDE_PARTS = ("/test262/", "/shell/", "/supporting/", "/Intl/")
SM_EXCLUDE_NAMES = {
    "shell.js", "browser.js", "user.js",
    "js-test-driver-begin.js", "js-test-driver-end.js",
}

# Duktape ecmascript tests for engine-specific (non-ECMAScript) builtins.
DUK_EXCLUDE_PARTS = (
    "/bi-duktape", "/bi-nodejs-buffer", "/bi-cbor", "/bi-plain-buffer",
    "/bi-logger", "/bi-performance", "/bi-textdecoder", "/bi-textencoder",
    "/bi-weakref", "/bi-finalization-registry", "/bi-atomics",
    "/bi-sharedarraybuffer", "/bi-bigint", "/bi-bigint64array",
    "/bi-biguint64array",
)
# Duktape expected-output markers, matching upstream util/runtest.py exactly:
#   /*===\n ... \n===*/  block form  (group 1, keeps trailing newline)
#   //>text            shorthand  (group 2 + '\n')
# All matches are concatenated in file order -> expected stdout.
DUK_EXPECT_RE = re.compile(
    r"/\*===\n((?:.|\r|\n)*?)^===\*/|//>(.*?)$", re.MULTILINE)


def rev_of(path):
    try:
        return subprocess.check_output(
            ["git", "-C", path, "rev-parse", "--short", "HEAD"],
            text=True, stderr=subprocess.DEVNULL).strip()
    except Exception:
        return ""


def license_of(path):
    for name in ("LICENSE", "LICENSE.md", "LICENSE.txt", "COPYING", "COPYING.md"):
        p = os.path.join(path, name)
        if os.path.isfile(p):
            return p
    return ""


def is_module(src):
    return bool(MODULE_RE.search(src))


def front_matter(desc, info, includes=None, module=False, async_=False):
    lines = ["/*---", f"description: {desc}", f"info: {info}"]
    if includes:
        lines.append("includes: [" + ", ".join(includes) + "]")
    flags = []
    if module:
        flags.append("module")
    if async_:
        flags.append("async")
    if flags:
        lines.append("flags: [" + ", ".join(flags) + "]")
    lines.append("---*/")
    return "\n".join(lines) + "\n"


def detect_flags(body):
    return {"module": is_module(body), "async_": "$DONE" in body}


def emit(srcdir, rel, body, fm):
    dest = os.path.join(TESTS, srcdir, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, "w", encoding="utf-8", errors="surrogateescape") as f:
        f.write(fm)
        f.write(body)
    return dest


def harvest_sm():
    root = os.path.join(JSE, "spidermonkey/mozjs-45.0.2/js/src/tests")
    srcid = "spidermonkey"
    rev = "mozjs-45.0.2"
    lic = license_of(os.path.join(JSE, "spidermonkey/mozjs-45.0.2"))
    count = 0
    for top in SM_TEST_DIRS:
        tdir = os.path.join(root, top)
        if not os.path.isdir(tdir):
            continue
        for dirpath, _dirs, files in os.walk(tdir):
            for fn in files:
                if not fn.endswith(".js") or fn in SM_EXCLUDE_NAMES:
                    continue
                full = os.path.join(dirpath, fn)
                rel_full = "/" + os.path.relpath(full, root)
                if any(p in rel_full for p in SM_EXCLUDE_PARTS):
                    continue
                try:
                    body = open(full, encoding="utf-8",
                                errors="surrogateescape").read()
                except OSError:
                    continue
                if body.startswith("#!"):
                    continue
                rel = os.path.relpath(full, tdir)
                fl = detect_flags(body)
                fm = front_matter(
                    f"sm {top}/{rel}",
                    f"source=spidermonkey-mozjs-45.0.2 license=MPL-2.0 rev={rev}",
                    includes=["sm-shell.js"], module=fl["module"],
                    async_=fl["async_"])
                emit(srcid, f"{top}/{rel}", body, fm)
                count += 1
    return count, lic


def harvest_jerry():
    root = os.path.join(JSE, "jerryscript/tests/jerry")
    srcid = "jerryscript"
    rev = rev_of(os.path.join(JSE, "jerryscript"))
    lic = license_of(os.path.join(JSE, "jerryscript"))
    count = 0
    for dirpath, dirs, files in os.walk(root):
        # skip jerry's own expected-failure dir
        if os.path.relpath(dirpath, root).split(os.sep)[0] == "fail":
            dirs[:] = []
            continue
        for fn in files:
            if not fn.endswith(".js"):
                continue
            full = os.path.join(dirpath, fn)
            try:
                body = open(full, encoding="utf-8",
                            errors="surrogateescape").read()
            except OSError:
                continue
            if body.startswith("#!"):
                continue
            rel = os.path.relpath(full, root)
            fl = detect_flags(body)
            fm = front_matter(
                f"jerry {rel}",
                f"source=jerryscript license=Apache-2.0 rev={rev}",
                includes=["jerry-shell.js"], module=fl["module"],
                async_=fl["async_"])
            emit(srcid, rel, body, fm)
            count += 1
    return count, lic


def harvest_duktape():
    root = os.path.join(JSE, "duktape/tests/ecmascript")
    srcid = "duktape"
    rev = rev_of(os.path.join(JSE, "duktape"))
    lic = license_of(os.path.join(JSE, "duktape"))
    count = converted = 0
    for dirpath, _dirs, files in os.walk(root):
        for fn in files:
            if not fn.endswith(".js"):
                continue
            full = os.path.join(dirpath, fn)
            rel_full = "/" + os.path.relpath(full, root)
            if any(p in rel_full for p in DUK_EXCLUDE_PARTS):
                continue
            try:
                body = open(full, encoding="utf-8",
                            errors="surrogateescape").read()
            except OSError:
                continue
            if body.startswith("#!"):
                continue
            rel = os.path.relpath(full, root)
            exp_parts = []
            for m in DUK_EXPECT_RE.finditer(body):
                if m.group(1) is not None:
                    exp_parts.append(m.group(1))
                else:
                    exp_parts.append(m.group(2) + "\n")
            if exp_parts:
                expected = "".join(exp_parts)
                body = body + (
                    "\n;__dukVerifyOutput(" + json.dumps(expected) + ");\n")
                fl = detect_flags(body)
                fm = front_matter(
                    f"duk {rel}",
                    f"source=duktape license=MIT rev={rev} kind=output-compare",
                    includes=["duk-output.js"], module=fl["module"],
                    async_=fl["async_"])
                converted += 1
            else:
                fl = detect_flags(body)
                fm = front_matter(
                    f"duk {rel}",
                    f"source=duktape license=MIT rev={rev}",
                    module=fl["module"], async_=fl["async_"])
            emit(srcid, rel, body, fm)
            count += 1
    return count, lic, converted


def harvest_nova():
    root = os.path.join(JSE, "nova/nova_vm/tests/sources")
    srcid = "nova"
    rev = rev_of(os.path.join(JSE, "nova"))
    lic = license_of(os.path.join(JSE, "nova"))
    count = 0
    if not os.path.isdir(root):
        return 0, lic
    for fn in sorted(os.listdir(root)):
        if not fn.endswith(".js"):
            continue
        full = os.path.join(root, fn)
        body = open(full, encoding="utf-8", errors="surrogateescape").read()
        if body.startswith("#!"):
            continue
        fl = detect_flags(body)
        fm = front_matter(
            f"nova {fn}",
            f"source=nova license=MPL-2.0 rev={rev}",
            module=fl["module"], async_=fl["async_"])
        emit(srcid, fn, body, fm)
        count += 1
    return count, lic


def write_shims():
    os.makedirs(HARNESS, exist_ok=True)

    # --- jerry-shell.js: jerry test-suite helpers -------------------------
    with open(os.path.join(HARNESS, "jerry-shell.js"), "w") as f:
        f.write(r"""// ComplyECMA enginetests shim: JerryScript test-suite helpers.
// jerry's own runner injects assert/gc; other engines need them defined.
(function () {
  var g = (function () { return this; })() || globalThis;
  function __fail(msg) { throw new Error("jerry-test: " + msg); }
  // Unconditional: jerry-suite assert() is truthy-loose, unlike test262's
  // strict assert(mustBeTrue === true). assert.js (auto-included after this
  // shim) still attaches assert.sameValue & friends onto this function.
  g.assert = function (cond, msg) {
    if (!cond) __fail(msg || ("assertion failed: " + String(cond)));
  };
  if (typeof g.assertEquals !== "function") {
    g.assertEquals = function (a, b, msg) {
      // jerry-suite semantics: loose-ish equality on primitives, identity else.
      if (a !== b && !(a == b)) __fail((msg || "assertEquals failed") +
        " (" + String(a) + " != " + String(b) + ")");
    };
  }
  if (typeof g.assertNotEquals !== "function") {
    g.assertNotEquals = function (a, b, msg) {
      if (a === b || a == b) __fail(msg || "assertNotEquals failed");
    };
  }
  if (typeof g.assertTrue !== "function") {
    g.assertTrue = function (v, msg) { if (v !== true) __fail(msg || "not true"); };
  }
  if (typeof g.assertFalse !== "function") {
    g.assertFalse = function (v, msg) { if (v !== false) __fail(msg || "not false"); };
  }
  if (typeof g.assertUndefined !== "function") {
    g.assertUndefined = function (v, msg) { if (v !== undefined) __fail(msg || "not undefined"); };
  }
  if (typeof g.assertNull !== "function") {
    g.assertNull = function (v, msg) { if (v !== null) __fail(msg || "not null"); };
  }
  if (typeof g.assertThrows !== "function") {
    g.assertThrows = function (fn, msg) {
      try { fn(); } catch (e) { return; }
      __fail(msg || "expected exception");
    };
  }
  if (typeof g.gc !== "function") { g.gc = function () {}; }
  if (typeof g.compareArray !== "function") {
    g.compareArray = function (a, b) {
      if (!a || !b || a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) if (a[i] !== b[i]) return false;
      return true;
    };
  }
})();
""")

    # --- duk-output.js: capture print() output and compare ---------------
    with open(os.path.join(HARNESS, "duk-output.js"), "w") as f:
        f.write(r"""// ComplyECMA enginetests shim: Duktape output-comparison tests.
// Captures print() calls and verifies the joined stdout against the
// expected block harvested from the test's /*=== ... ===*/ comment.
(function () {
  var g = (function () { return this; })() || globalThis;
  var __lines = [];
  g.print = function () {
    var parts = [];
    for (var i = 0; i < arguments.length; i++) parts.push(String(arguments[i]));
    __lines.push(parts.join(" "));
  };
  g.__dukVerifyOutput = function (expected) {
    var actual = __lines.join("\n");
    var norm = function (s) { return String(s).replace(/\s+$/, ""); };
    if (norm(actual) === norm(expected)) return;
    var ea = expected.split("\n"), aa = actual.split("\n");
    var i = 0;
    while (i < ea.length && i < aa.length && ea[i] === aa[i]) i++;
    var ctx = function (arr) {
      return arr.slice(Math.max(0, i - 2), i + 3).join("\\n");
    };
    throw new Error("duk-output mismatch at line " + (i + 1) +
      "\n--- expected ---\n" + ctx(ea) +
      "\n--- actual ---\n" + ctx(aa));
  };
})();
""")

    # --- sm-shell.js: SpiderMonkey js-shell assert library --------------
    with open(os.path.join(HARNESS, "sm-shell.js"), "w") as f:
        f.write(SM_SHELL_JS)

    # Standard harness files the builder auto-includes for every non-raw test:
    # assert.js + sta.js are mandatory; doneprintHandle.js is pulled in by
    # flags:[async]. Copied verbatim from the pinned test262 checkout (BSD-3).
    t262h = os.path.join(JSE, "test262/harness")
    for name in ("assert.js", "sta.js", "doneprintHandle.js"):
        src = os.path.join(t262h, name)
        dst = os.path.join(HARNESS, name)
        if os.path.isfile(src):
            shutil.copy(src, dst)
        else:
            print(f"WARN: missing {src}", file=sys.stderr)


def main():
    os.makedirs(TESTS, exist_ok=True)
    os.makedirs(LICENSES, exist_ok=True)
    write_shims()

    results = {}
    licmap = {}
    for fn in (harvest_sm, harvest_jerry, harvest_duktape, harvest_nova):
        out = fn()
        count = out[0]
        lic = out[1]
        name = fn.__name__.replace("harvest_", "")
        results[name] = count if not isinstance(count, tuple) else count[0]
        if name == "duktape":
            results["duktape_output_tests"] = out[2]
        if lic:
            base = os.path.basename(lic)
            dst = os.path.join(LICENSES, name + "-" + base)
            if not os.path.exists(dst):
                shutil.copy(lic, dst)
            licmap[name] = lic

    with open(os.path.join(OUT, "SOURCES.md"), "w") as f:
        f.write("# enginetests suite — provenance\n\n")
        f.write("Tests harvested from each comparison engine's own regression/"
                "pathological JS suite and converted to test262-harness format "
                "(front-matter prepended; original bytes preserved below it).\n\n")
        f.write("| source dir | tests | upstream license | notes |\n")
        f.write("|---|---|---|---|\n")
        f.write(f"| spidermonkey | {results.get('sm', 0)} | MPL-2.0 | "
                "mozjs-45.0.2 js/src/tests js1_*/ecma_* (shell builtins shimmed) |\n")
        f.write(f"| jerryscript | {results.get('jerry', 0)} | Apache-2.0 | "
                "tests/jerry + es.next (fail/ excluded) |\n")
        f.write(f"| duktape | {results.get('duktape', 0)} "
                f"({results.get('duktape_output_tests', 0)} output-converted) | "
                "MIT | tests/ecmascript, engine-specific bi-* excluded |\n")
        f.write(f"| nova | {results.get('nova', 0)} | MPL-2.0 | "
                "nova_vm/tests/sources (self-contained) |\n")
        f.write("\nLicense texts copied to `licenses/`. Each test file's "
                "front-matter `info:` records source+license+revision.\n")

    print(json.dumps(results, indent=2))


SM_SHELL_JS = r"""// ComplyECMA enginetests shim: SpiderMonkey js-shell helpers.
// Reimplements the assert*/shell builtins that js/src/tests rely on.
// assertEq uses SameValue semantics (matching SM's js.cpp AssertEq).
(function () {
  var g = (function () { return this; })() || globalThis;

  function __fail(msg) { throw new Error("sm-test: " + (msg || "assertion failed")); }
  function __str(v) {
    try {
      if (typeof v === "string") return '"' + v + '"';
      if (v && v.message) return String(v.name || "Error") + ": " + v.message;
      return String(v);
    } catch (e) { return "<unprintable>"; }
  }
  function __sameValue(a, b) {
    if (a === b) return a !== 0 || 1 / a === 1 / b; // +0/-0 distinct
    return a !== a && b !== b;                       // NaN equals NaN
  }
  function __deepEq(a, b, seen) {
    if (__sameValue(a, b)) return true;
    if (typeof a !== "object" || typeof b !== "object" || a === null || b === null)
      return a === b;
    seen = seen || [];
    for (var i = 0; i < seen.length; i += 2)
      if (seen[i] === a && seen[i + 1] === b) return true;
    seen.push(a, b);
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      var k = ka[i];
      if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
      if (!__deepEq(a[k], b[k], seen)) return false;
    }
    return true;
  }
  function __fmt(v) {
    try { return JSON.stringify(v); } catch (e) { return __str(v); }
  }

  var A = g.__smAssert = {};

  A.assertEq = function (actual, expected, msg) {
    if (!__sameValue(actual, expected))
      __fail((msg ? msg + ": " : "") + "expected " + __str(expected) +
             ", got " + __str(actual));
  };
  A.assertEqX = A.assertEq;
  A.assertSameValue = A.assertEq;
  A.assertDeepEq = function (actual, expected, msg) {
    if (!__deepEq(actual, expected))
      __fail((msg ? msg + ": " : "") + "deepEqual failed: expected " +
             __fmt(expected) + ", got " + __fmt(actual));
  };
  A.assertArrayEquals = A.assertDeepEq;
  A.assertObjectEquals = A.assertDeepEq;
  A.assertThrows = function (fn, errType, msg) {
    try { fn(); } catch (e) {
      if (errType === undefined || (e instanceof errType) ||
          (typeof errType === "function" && e && e.name === errType.name)) return;
      __fail((msg ? msg + ": " : "") + "wrong exception: " + __str(e));
    }
    __fail((msg ? msg + ": " : "") + "expected exception, none thrown");
  };
  A.assertThrowsInstanceOf = function (fn, ctor, msg) {
    try { fn(); } catch (e) {
      if (e instanceof ctor) return;
      __fail((msg ? msg + ": " : "") + "expected " + (ctor && ctor.name) +
             ", got " + __str(e));
    }
    __fail((msg ? msg + ": " : "") + "expected " + (ctor && ctor.name) +
           ", none thrown");
  };
  A.assertThrowsValue = function (fn, val, msg) {
    try { fn(); } catch (e) {
      if (__sameValue(e, val) || e === val) return;
      __fail((msg ? msg + ": " : "") + "expected exception " + __str(val) +
             ", got " + __str(e));
    }
    __fail((msg ? msg + ": " : "") + "expected exception " + __str(val) +
           ", none thrown");
  };
  A.assertError = A.assertThrows;
  A.assertExpr = function (code, msg) {
    try { new Function("return (" + code + ")"); }
    catch (e) { __fail((msg ? msg + ": " : "") + "bad expr: " + code); }
  };
  A.assertStmt = function (code, msg) {
    try { new Function(code); }
    catch (e) { __fail((msg ? msg + ": " : "") + "bad stmt: " + code); }
  };
  A.assertGlobalExpr = function (code, msg) {
    try { (1, eval)("(" + code + ")"); }
    catch (e) { __fail((msg ? msg + ": " : "") + "bad global expr: " + code); }
  };
  A.assertGlobalStmt = function (code, msg) {
    try { (1, eval)(code); }
    catch (e) { __fail((msg ? msg + ": " : "") + "bad global stmt: " + code); }
  };
  A.assertDecl = A.assertStmt;
  A.assertIteratorNext = function (iter, expected, msg) {
    var r = iter.next();
    if (expected === undefined ? r.done : (!r.done && __sameValue(r.value, expected))) return;
    __fail((msg ? msg + ": " : "") + "iteratorNext failed: " + __fmt(r));
  };
  A.assertIteratorDone = function (iter, msg) {
    var r = iter.next();
    if (r.done === true) return;
    __fail((msg ? msg + ": " : "") + "expected done, got value " + __str(r.value));
  };
  A.assertIteratorResult = function (iter, value, done, msg) {
    var r = iter.next();
    if (__sameValue(r.value, value) && r.done === done) return;
    __fail((msg ? msg + ": " : "") + "iteratorResult failed: " + __fmt(r));
  };
  A.assertTypedEqual = function (a, b, msg) {
    if (!__deepEq(a, b))
      __fail((msg ? msg + ": " : "") + "typed arrays differ");
  };
  A.assertNear = function (a, b, epsilon, msg) {
    if (Math.abs(a - b) > (epsilon === undefined ? 1e-6 : epsilon))
      __fail((msg ? msg + ": " : "") + "near failed: " + a + " vs " + b);
  };
  A.assertFloatEquals = A.assertNear;
  A.assertThisArg = function (expected, fn, msg) {
    var seen;
    fn.call(function () { seen = this; });
    if (seen !== expected)
      __fail((msg ? msg + ": " : "") + "thisArg mismatch");
  };
  A.assertStringify = function (v, msg) {
    try {
      var s = JSON.stringify(v);
      if (JSON.stringify(JSON.parse(s)) !== s && typeof v === "object" && v !== null) {
        // not all objects round-trip canonically; only check parse works
      }
    } catch (e) { __fail((msg ? msg + ": " : "") + "stringify failed"); }
  };
  A.assertTrue = function (v, msg) { if (v !== true) __fail(msg || "not true"); };
  A.assertFalse = function (v, msg) { if (v !== false) __fail(msg || "not false"); };
  A.assertClass = function (fn, msg) {
    if (typeof fn !== "function") __fail(msg || "not a class/function");
  };
  A.assertClassError = function (fn, msg) {
    try { fn(); } catch (e) {
      if (e instanceof TypeError) return;
      __fail((msg ? msg + ": " : "") + "expected TypeError, got " + __str(e));
    }
    __fail((msg ? msg + ": " : "") + "expected TypeError, none thrown");
  };
  A.assertNewTarget = function (fn, expected, msg) {
    var seen;
    function T() { seen = new.target; fn.call(this); }
    try { Reflect.construct(T, []); } catch (e) {}
    if (expected !== undefined && seen !== expected)
      __fail((msg ? msg + ": " : "") + "newTarget mismatch");
  };
  A.assertEqArray = function (expected, actual, msg) {
    if (!expected || !actual || expected.length !== actual.length)
      __fail((msg ? msg + ": " : "") + "array length mismatch");
    for (var i = 0; i < expected.length; i++)
      if (!__sameValue(expected[i], actual[i]))
        __fail((msg ? msg + ": " : "") + "array element " + i +
               ": expected " + __str(expected[i]) + ", got " + __str(actual[i]));
  };

  // --- shell builtins (best effort; unsupported ones throw) -------------
  function __unsupported(name) {
    return function () { throw new Error("sm-shell: " + name + " unsupported"); };
  }
  if (typeof g.uneval !== "function") {
    g.uneval = function (v) {
      if (typeof v === "function") { try { return v.toString(); } catch (e) {} }
      if (typeof v === "string") return JSON.stringify(v);
      try { return String(v); } catch (e) { return "undefined"; }
    };
  }
  if (typeof g.snarf !== "function") g.snarf = __unsupported("snarf");
  if (typeof g.read !== "function") g.read = __unsupported("read");
  if (typeof g.load !== "function") g.load = __unsupported("load");
  if (typeof g.loadRelativeToScript !== "function")
    g.loadRelativeToScript = __unsupported("loadRelativeToScript");
  if (typeof g.quit !== "function") g.quit = function () {};
  if (typeof g.version !== "function") g.version = function () { return "compliant-shell"; };
  if (typeof g.printErr !== "function")
    g.printErr = function () {
      var s = Array.prototype.join.call(arguments, " ");
      if (typeof g.print === "function") g.print(s);
    };
  if (typeof g.write !== "function") g.write = function () {};
  if (typeof g.readline !== "function") g.readline = function () { return ""; };
  if (typeof g.sleep !== "function") g.sleep = function (ms) {
    var end = Date.now() + ms; while (Date.now() < end) {}
  };
  if (typeof g.elapsed !== "function") { var __t0 = Date.now(); g.elapsed = function () { return Date.now() - __t0; }; }
  if (typeof g.dateNow !== "function") g.dateNow = function () { return Date.now(); };
  if (typeof g.newGlobal !== "function") g.newGlobal = function () { return g; };
  if (typeof g.serialize !== "function") {
    g.serialize = function (v) {
      try { return JSON.stringify(v); } catch (e) { throw new Error("serialize failed"); }
    };
  }
  if (typeof g.deserialize !== "function") {
    g.deserialize = function (s) { return JSON.parse(s); };
  }
  if (typeof g.evalcx !== "function") g.evalcx = function (c) { return (1, eval)(c); };
  if (typeof g.evaluate !== "function") g.evaluate = function (c) { return (1, eval)(c); };
  if (typeof g.parse !== "function") g.parse = function (c) { new Function(c); };
  if (typeof g.syntaxParse !== "function") g.syntaxParse = g.parse;
  if (typeof g.compile !== "function") g.compile = function (c) { return new Function(c); };
  if (typeof g.run !== "function") g.run = function (f) { return f(); };
  if (typeof g.objectEmulatingUndefined !== "function")
    g.objectEmulatingUndefined = function () { return {}; };
  if (typeof g.getSharedArrayBuffer !== "function")
    g.getSharedArrayBuffer = function () { return new ArrayBuffer(0); };
  if (typeof g.setSharedArrayBuffer !== "function") g.setSharedArrayBuffer = function () {};
  if (typeof g.createMappedArrayBuffer !== "function")
    g.createMappedArrayBuffer = function (n) { return new ArrayBuffer(n); };
  if (typeof g.enableLastWarning !== "function") g.enableLastWarning = function () {};
  if (typeof g.disableLastWarning !== "function") g.disableLastWarning = function () {};
  if (typeof g.getLastWarning !== "function") g.getLastWarning = function () { return null; };
  if (typeof g.clearLastWarning !== "function") g.clearLastWarning = function () {};
  if (typeof g.notes !== "function") g.notes = function () {};
  if (typeof g.thisFilename !== "function") g.thisFilename = function () { return "test.js"; };
  if (typeof g.stackDump !== "function") g.stackDump = function () {};
  if (typeof g.shapeOf !== "function") g.shapeOf = function () { return ""; };
  if (typeof g.intern !== "function") g.intern = function (s) { return String(s); };
  if (typeof g.isCachingEnabled !== "function") g.isCachingEnabled = function () { return false; };
  if (typeof g.setCachingEnabled !== "function") g.setCachingEnabled = function () {};
  if (typeof g.getMaxArgs !== "function") g.getMaxArgs = function () { return 500; };
  if (typeof g.throwError !== "function") g.throwError = function (m) { throw new Error(m); };
  if (typeof g.timeout !== "function") g.timeout = function () {};
  if (typeof g.options !== "function") g.options = function () { return ""; };
  if (typeof g.trackedOpts !== "function") g.trackedOpts = function () { return ""; };
  if (typeof g.getModuleLoadPath !== "function") g.getModuleLoadPath = function () { return ""; };
  if (typeof g.setModuleResolveHook !== "function") g.setModuleResolveHook = function () {};
  if (typeof g.getSelfHostedValue !== "function") g.getSelfHostedValue = __unsupported("getSelfHostedValue");
  if (typeof g.withSourceHook !== "function") g.withSourceHook = function () {};
  if (typeof g.offThreadCompileScript !== "function") g.offThreadCompileScript = __unsupported("offThreadCompileScript");
  if (typeof g.runOffThreadScript !== "function") g.runOffThreadScript = __unsupported("runOffThreadScript");
  if (typeof g.evalInWorker !== "function") g.evalInWorker = __unsupported("evalInWorker");
  if (typeof g.nestedShell !== "function") g.nestedShell = __unsupported("nestedShell");
  if (typeof g.help !== "function") g.help = function () {};
  // jit-test helpers: split() is the SM shell's string splitter; inIon()/
  // inBaseline() report JIT tier — always false outside SpiderMonkey.
  if (typeof g.split !== "function") {
    g.split = function (str, sep) {
      str = String(str);
      if (sep === undefined || sep === "") return [str];
      return str.split(String(sep));
    };
  }
  if (typeof g.inIon !== "function") g.inIon = function () { return false; };
  if (typeof g.inBaseline !== "function") g.inBaseline = function () { return false; };
  var disNames = ["dis", "disassemble", "disfile", "dissrc", "dumpStaticScopeChain",
                  "decompileFunction", "decompileThis", "printProfilerEvents",
                  "startTimingMutator", "stopTimingMutator", "stackPointerInfo",
                  "getslx", "entryPoints", "cacheEntry", "clone", "arrayInfo",
                  "invokeInterruptCallback", "interruptIf", "setInterruptCallback",
                  "parseModule"];
  for (var i = 0; i < disNames.length; i++) {
    if (typeof g[disNames[i]] !== "function") g[disNames[i]] = __unsupported(disNames[i]);
  }

  // export flat globals (tests call assertEq(...) unqualified)
  var names = Object.keys(A);
  for (var i = 0; i < names.length; i++) {
    if (typeof g[names[i]] !== "function") g[names[i]] = A[names[i]];
  }
})();
"""


if __name__ == "__main__":
    main()
