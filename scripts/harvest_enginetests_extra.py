#!/usr/bin/env python3
"""harvest_enginetests_extra.py — round-2 pathological-JS sources.

Runs on the suite host (cloned repos live under $JSE/upstream-src). Appends new
sources to $JSE/enginetests-raw/ without touching the round-1 harvest:

  v8          test/mjsunit (non-intrinsic, non-V8-internals subset)
  jit-test    mozjs-45 js/src/jit-test (ECMA dirs; SM JIT internals excluded)
  quickjs     quickjs-ng tests/ (assert.js import rewritten to globals)
  rhino       rhino tests/testsrc/jstests (assert.js load stripped)
  v7          v7 tests/large_ast.js (parser stress)

Writes additional harness shims (mjsunit-shim.js, v8-d8-shim.js,
wasm-module-builder.js verbatim, quickjs-shim.js) and appends provenance
to SOURCES.md.
"""
import json
import os
import re
import shutil
import subprocess
import sys

JSE = os.path.expanduser(os.environ.get("JSE", "~/develop/jsengines"))
SRC = os.path.join(JSE, "upstream-src")
OUT = os.path.join(JSE, "enginetests-raw")  # curate_enginetests.py builds enginetests/
TESTS = os.path.join(OUT, "tests")
HARNESS = os.path.join(OUT, "harness")
LICENSES = os.path.join(OUT, "licenses")

MODULE_RE = re.compile(
    r'^\s*(?:import\s+(?!\()|import\s*["\']|export\s+(?!\())', re.M)
INTRINSIC_RE = re.compile(r"%[A-Z_][A-Za-z_0-9]*\(")
FILES_RE = re.compile(r"^// Files:", re.M)


def rev_of(path):
    try:
        return subprocess.check_output(
            ["git", "-C", path, "rev-parse", "--short", "HEAD"],
            text=True, stderr=subprocess.DEVNULL).strip()
    except Exception:
        return ""


def license_of(path):
    for name in ("LICENSE", "LICENSE.md", "LICENSE.txt", "COPYING",
                 "COPYING.md", "LICENSE.v8"):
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


def emit(srcid, rel, body, fm):
    dest = os.path.join(TESTS, srcid, rel)
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    with open(dest, "w", encoding="utf-8", errors="surrogateescape") as f:
        f.write(fm)
        f.write(body)
    return dest


def read_body(path):
    try:
        return open(path, encoding="utf-8", errors="surrogateescape").read()
    except OSError:
        return None


def iter_js(root):
    for dirpath, _dirs, files in os.walk(root):
        for fn in files:
            if fn.endswith((".js", ".mjs")):
                yield os.path.join(dirpath, fn)


# ---------------------------------------------------------------- v8 mjsunit

# Top-level mjsunit subdirs that test V8's optimizing pipeline / host APIs
# rather than ECMAScript semantics — every non-V8 engine fails them for
# harness reasons, so they carry no signal.
V8_EXCLUDE_DIRS = {
    "baseline", "ignition", "maglev", "turbolev", "turboshaft", "compiler",
    "opt-proto-seq", "lithium", "lower_limits_mode", "type-profile",
    "protector-cell", "math-sum-precise", "d8", "tools", "third_party",
    "sandbox", "async-hooks",
}
V8_EXCLUDE_FILES = {"mjsunit.js"}


def v8_helper_paths(root):
    """Files pulled in via d8.file.execute()/load() are helpers, not tests."""
    pat = re.compile(
        r'(?:d8\.file\.execute|d8\.file\.read|\bload)\(\s*["\']'
        r'(test/mjsunit/[^"\']+)["\']')
    helpers = set()
    for full in iter_js(root):
        body = read_body(full)
        if not body:
            continue
        for m in pat.finditer(body):
            helpers.add(m.group(1))
    return helpers


def harvest_v8():
    root = os.path.join(SRC, "v8/test/mjsunit")
    if not os.path.isdir(root):
        return 0, ""
    srcid, rev = "v8", rev_of(os.path.join(SRC, "v8"))
    lic = license_of(os.path.join(SRC, "v8"))
    helpers = v8_helper_paths(root)
    # map 'test/mjsunit/x.js' -> abs path for exclusion check
    count = skipped = 0
    for full in iter_js(root):
        rel = os.path.relpath(full, root)
        rel_slash = rel.replace(os.sep, "/")
        top = rel_slash.split("/", 1)[0]
        if top in V8_EXCLUDE_DIRS:
            skipped += 1
            continue
        if rel_slash in V8_EXCLUDE_FILES or ("test/mjsunit/" + rel_slash) in helpers:
            skipped += 1
            continue
        body = read_body(full)
        if body is None or body.startswith("#!"):
            continue
        if INTRINSIC_RE.search(body) or FILES_RE.search(body):
            skipped += 1
            continue
        is_wasm = ("/wasm/" in "/" + rel_slash or "wasm/" in rel_slash
                   or "wasm-module-builder" in body or "WasmModuleBuilder" in body)
        inc = ["mjsunit-shim.js", "v8-d8-shim.js"]
        if is_wasm:
            inc.append("wasm-module-builder.js")
        module = (full.endswith(".mjs")
                  or re.search(r"Flags:[^\n]*--module", body) is not None
                  or is_module(body))
        fl = {"module": module, "async_": "$DONE" in body}
        fm = front_matter(
            f"v8 mjsunit/{rel_slash}",
            f"source=v8-mjsunit license=BSD-3-Clause rev={rev}",
            includes=inc, module=fl["module"], async_=fl["async_"])
        # harness only discovers *.js — .mjs content is emitted as .js
        out_rel = (rel_slash[:-4] + ".js"
                   if rel_slash.endswith(".mjs") else rel_slash)
        emit(srcid, out_rel, body, fm)
        count += 1
    print(f"v8: {count} harvested, {skipped} skipped", file=sys.stderr)
    return count, lic


# ---------------------------------------------------------------- jit-test

JIT_EXCLUDE_DIRS = {
    "SIMD", "TypedObject", "ion", "jaeger", "baseline", "debug", "pic",
    "ctypes", "profiler", "xdr", "self-hosting", "tracelogger",
    "heap-analysis", "coverage", "self-test",
}


def harvest_jit():
    root = os.path.join(SRC, "mozjs-45.0.2/js/src/jit-test/tests")
    if not os.path.isdir(root):
        return 0, ""
    srcid, rev = "spidermonkey-jit", "mozjs-45.0.2"
    lic = license_of(os.path.join(SRC, "mozjs-45.0.2"))
    count = skipped = 0
    for full in iter_js(root):
        rel = os.path.relpath(full, root)
        rel_slash = rel.replace(os.sep, "/")
        top = rel_slash.split("/", 1)[0]
        if "/" in rel_slash and top in JIT_EXCLUDE_DIRS:
            skipped += 1
            continue
        if top in JIT_EXCLUDE_DIRS and "/" not in rel_slash:
            # loose files at tests/ root are fine; dir check only for dirs
            pass
        body = read_body(full)
        if body is None or body.startswith("#!"):
            continue
        fl = detect_flags(body)
        fm = front_matter(
            f"jit {rel_slash}",
            "source=spidermonkey-jit-test license="
            # one V8 benchmark in there, DeltaBlue, carries its own licence
            + ("GPL-2.0-or-later" if "GNU General Public License" in body[:2000] else "MPL-2.0")
            + f" rev={rev}",
            includes=["sm-shell.js"], module=fl["module"],
            async_=fl["async_"])
        emit(srcid, rel_slash, body, fm)
        count += 1
    print(f"jit-test: {count} harvested, {skipped} skipped", file=sys.stderr)
    return count, lic


# ----------------------------------------------------------------- quickjs

QJS_ASSERT_IMPORT_RE = re.compile(
    r"^import\s+[^;]*?from\s*['\"]\.{1,2}/assert\.js['\"]\s*;?\s*$\n?",
    re.MULTILINE)


def harvest_quickjs():
    root = os.path.join(SRC, "quickjs/tests")
    if not os.path.isdir(root):
        return 0, ""
    srcid = "quickjs"
    rev = rev_of(os.path.join(SRC, "quickjs"))
    lic = license_of(os.path.join(SRC, "quickjs"))
    count = 0
    for full in iter_js(root):
        rel = os.path.relpath(full, root)
        rel_slash = rel.replace(os.sep, "/")
        if rel_slash == "assert.js":
            continue
        body = read_body(full)
        if body is None or body.startswith("#!"):
            continue
        body = QJS_ASSERT_IMPORT_RE.sub("", body)
        fl = detect_flags(body)
        fm = front_matter(
            f"qjs {rel_slash}",
            f"source=quickjs-ng license=MIT rev={rev}",
            includes=["quickjs-shim.js"], module=fl["module"],
            async_=fl["async_"])
        emit(srcid, rel_slash, body, fm)
        count += 1
    print(f"quickjs: {count} harvested", file=sys.stderr)
    return count, lic


# ------------------------------------------------------------------ rhino

RHINO_ASSERT_LOAD_RE = re.compile(
    r"^\s*load\(\s*['\"](?:testsrc/)?assert\.js['\"]\s*\)\s*;?\s*$\n?",
    re.MULTILINE)


def harvest_rhino():
    root = os.path.join(SRC, "rhino/tests/testsrc/jstests")
    if not os.path.isdir(root):
        return 0, ""
    srcid = "rhino"
    rev = rev_of(os.path.join(SRC, "rhino"))
    lic = license_of(os.path.join(SRC, "rhino"))
    count = 0
    for full in iter_js(root):
        rel = os.path.relpath(full, root)
        rel_slash = rel.replace(os.sep, "/")
        body = read_body(full)
        if body is None or body.startswith("#!"):
            continue
        body = RHINO_ASSERT_LOAD_RE.sub("", body)
        fl = detect_flags(body)
        fm = front_matter(
            f"rhino {rel_slash}",
            f"source=rhino-jstests license=MPL-2.0 rev={rev}",
            includes=["mjsunit-shim.js"], module=fl["module"],
            async_=fl["async_"])
        emit(srcid, rel_slash, body, fm)
        count += 1
    print(f"rhino: {count} harvested", file=sys.stderr)
    return count, lic


# -------------------------------------------------------------------- v7

def harvest_v7():
    f = os.path.join(SRC, "v7/tests/large_ast.js")
    if not os.path.isfile(f):
        return 0, ""
    body = read_body(f)
    if body is None:
        return 0, ""
    rev = rev_of(os.path.join(SRC, "v7"))
    lic = license_of(os.path.join(SRC, "v7"))
    fm = front_matter(
        "v7 large_ast",
        f"source=v7 license=GPL-2.0-only rev={rev}",
        module=False, async_=False)
    emit("v7", "large_ast.js", body, fm)
    return 1, lic


# ------------------------------------------------------------------ shims

def write_extra_shims():
    os.makedirs(HARNESS, exist_ok=True)
    with open(os.path.join(HARNESS, "mjsunit-shim.js"), "w") as f:
        f.write(MJSUNIT_SHIM_JS)
    with open(os.path.join(HARNESS, "v8-d8-shim.js"), "w") as f:
        f.write(V8_D8_SHIM_JS)
    with open(os.path.join(HARNESS, "quickjs-shim.js"), "w") as f:
        f.write(QUICKJS_SHIM_JS)
    # wasm-module-builder.js is copied verbatim (BSD-3-Clause, V8 project).
    src = os.path.join(SRC, "v8/test/mjsunit/wasm/wasm-module-builder.js")
    dst = os.path.join(HARNESS, "wasm-module-builder.js")
    if os.path.isfile(src):
        shutil.copy(src, dst)
    else:
        print("WARN: missing wasm-module-builder.js", file=sys.stderr)


SOURCES_NOTE = """
## Round 2 — additional upstream sources (clones in upstream-src)

| source dir | tests | upstream license | notes |
|---|---|---|---|
| v8 | {v8} | BSD-3-Clause | test/mjsunit non-intrinsic subset; V8-pipeline-internal dirs, `// Files:` multi-file tests, %-intrinsic tests excluded; wasm tests get wasm-module-builder.js + d8 shim |
| spidermonkey-jit | {jit} | MPL-2.0 | mozjs-45 js/src/jit-test ECMA dirs; SM JIT-internals dirs (ion/jaeger/baseline/debug/pic/SIMD/TypedObject/ctypes/profiler/xdr/self-hosting/tracelogger/heap-analysis/coverage/self-test) excluded |
| quickjs | {quickjs} | MIT | quickjs-ng tests/; `import {{assert}} from "./assert.js"` rewritten to quickjs-shim globals |
| rhino | {rhino} | MPL-2.0 | rhino tests/testsrc/jstests; `load("testsrc/assert.js")` stripped, mjsunit-shim provides asserts |
| v7 | {v7} | GPL-2.0 | v7 tests/large_ast.js parser stress |

Skipped after inspection: nashorn (jtreg/Java-interop harness), hermes
(compiler-internal test inputs), boa/goja/mujs/kiesel/llrt/beastjs (no
pass/fail JS test corpus), jerryscript fail/ (negative tests), duktape
perf/ (benchmarks).
"""


def main():
    os.makedirs(TESTS, exist_ok=True)
    os.makedirs(LICENSES, exist_ok=True)
    write_extra_shims()

    results = {}
    licmap = {}
    for fn in (harvest_v8, harvest_jit, harvest_quickjs, harvest_rhino,
               harvest_v7):
        count, lic = fn()
        name = fn.__name__.replace("harvest_", "")
        results[name] = count
        if lic:
            base = os.path.basename(lic)
            dst = os.path.join(LICENSES, name + "-" + base)
            if not os.path.exists(dst):
                shutil.copy(lic, dst)
            licmap[name] = lic

    sm = os.path.join(OUT, "SOURCES.md")
    with open(sm, "a") as f:
        f.write(SOURCES_NOTE.format(**results))

    print(json.dumps(results, indent=2))


V8_D8_SHIM_JS = r"""// ComplyECMA enginetests shim: minimal d8.file API for V8 mjsunit tests.
// d8.file.execute(path)/read(path) only know the files we bundle as harness
// includes; anything else throws (honest failure for host-dependent tests).
(function () {
  var g = (typeof globalThis !== "undefined") ? globalThis
          : (function () { return this; })();
  function __fail(path) {
    throw new Error("v8-d8-shim: unsupported file access: " + path);
  }
  var file = {
    execute: function (path) {
      if (/wasm-module-builder\.js$/.test(String(path))) return; // pre-included
      __fail(path);
    },
    read: function (path) { __fail(path); },
    readbuffer: function (path) { __fail(path); }
  };
  g.d8 = { file: file };
  // Some tests use plain load(); route it through the same dispatch.
  if (typeof g.__v8D8ShimLoad !== "function") {
    g.__v8D8ShimLoad = true;
    var prevLoad = g.load;
    g.load = function (path) {
      if (/wasm-module-builder\.js$/.test(String(path))) return;
      if (typeof prevLoad === "function") return prevLoad(path);
      __fail(path);
    };
  }
})();
"""

QUICKJS_SHIM_JS = r"""// ComplyECMA enginetests shim: quickjs-ng tests/assert.js as globals.
// Verbatim ES5 port of upstream tests/assert.js (MIT, quickjs-ng).
(function () {
  var g = (typeof globalThis !== "undefined") ? globalThis
          : (function () { return this; })();

  g.assert = function (actual, expected, message) {
    if (arguments.length === 1)
      expected = true;
    if (typeof actual === typeof expected) {
      if (actual === expected) {
        if (actual !== 0 || (1 / actual) === (1 / expected))
          return;
      }
      if (typeof actual === "number") {
        if (isNaN(actual) && isNaN(expected))
          return;
      }
      if (typeof actual === "object") {
        if (actual !== null && expected !== null
        &&  actual.constructor === expected.constructor
        &&  actual.toString() === expected.toString())
          return;
      }
    }
    throw Error("assertion failed: got |" + actual + "|" +
                ", expected |" + expected + "|" +
                (message ? " (" + message + ")" : ""));
  };

  g.assertThrows = function (err, func) {
    var ex;
    ex = false;
    try {
      func();
    } catch (e) {
      ex = true;
      g.assert(e instanceof err);
    }
    g.assert(ex, true, "exception expected");
  };

  g.assertArrayEquals = function (a, b) {
    if (!Array.isArray(a) || !Array.isArray(b))
      return g.assert(false);
    g.assert(a.length, b.length);
    a.forEach(function (value, idx) {
      g.assert(b[idx], value);
    });
  };
})();
"""

MJSUNIT_SHIM_JS = r"""// ComplyECMA enginetests shim: V8 mjsunit / Mozilla assert framework.
// ES5 port of test/mjsunit/mjsunit.js core semantics (BSD-3-Clause, V8).
// Covers the assert* API used by V8 mjsunit and Rhino jstests. V8-native
// helpers (assertOptimized/isOptimized/...) degrade gracefully: predicates
// report "not optimized" and positive-opt asserts fail honestly.
(function () {
  var g = (typeof globalThis !== "undefined") ? globalThis
          : (function () { return this; })();

  function __fail(msg) { throw new Error("mjsunit: " + (msg || "Fail" + "ure")); }
  function __str(v) {
    try {
      if (typeof v === "string") return '"' + v + '"';
      if (v && v.message) return String(v.name || "Error") + ": " + v.message;
      return String(v);
    } catch (e) { return "<unprintable>"; }
  }
  function __objectIs(a, b) { // SameValue (ES5 polyfill of Object.is)
    if (a === b) return a !== 0 || 1 / a === 1 / b;
    return a !== a && b !== b;
  }
  var __ObjectPrototypeToString = Object.prototype.toString;
  function __classOf(object) {
    var string = __ObjectPrototypeToString.call(object);
    return string.substring(8, string.length - 1);
  }
  function __valueOf(value) {
    switch (__classOf(value)) {
      case "Number": return Number.prototype.valueOf.call(value);
      case "String": return String.prototype.valueOf.call(value);
      case "Boolean": return Boolean.prototype.valueOf.call(value);
      case "Date": return Date.prototype.valueOf.call(value);
      default:
        if (typeof BigInt !== "undefined" && __classOf(value) === "BigInt")
          return BigInt.prototype.valueOf.call(value);
        return value;
    }
  }
  function __deepObjectEquals(a, b) {
    var aProps = Object.getOwnPropertyNames(a).sort();
    var bProps = Object.getOwnPropertyNames(b).sort();
    if (aProps.length !== bProps.length) return false;
    for (var i = 0; i < aProps.length; i++) {
      if (aProps[i] !== bProps[i]) return false;
      if (!__deepEquals(a[aProps[i]], b[bProps[i]])) return false;
    }
    return true;
  }
  function __deepEquals(a, b) {
    if (a === b) {
      if (a === 0) return (1 / a) === (1 / b);
      return true;
    }
    if (typeof a !== typeof b) return false;
    if (typeof a === "number") return isNaN(a) && isNaN(b);
    if (typeof a !== "object" && typeof a !== "function") return false;
    var objectClass = __classOf(a);
    if (objectClass !== __classOf(b)) return false;
    switch (objectClass) {
      case "RegExp":
        return RegExp.prototype.toString.call(a) ===
               RegExp.prototype.toString.call(b);
      case "Function":
        return false;
      case "Array":
        if (a.length !== b.length) return false;
        for (var i = 0; i < a.length; i++) {
          if ((i in a) !== (i in b)) return false;
          if (!__deepEquals(a[i], b[i])) return false;
        }
        return true;
      case "Int8Array": case "Uint8Array": case "Uint8ClampedArray":
      case "Int16Array": case "Uint16Array":
      case "Int32Array": case "Uint32Array":
      case "BigInt64Array": case "BigUint64Array":
        if (a.length !== b.length) return false;
        for (var j = 0; j < a.length; j++) if (a[j] !== b[j]) return false;
        return true;
      case "Float32Array": case "Float64Array":
        if (a.length !== b.length) return false;
        for (var k = 0; k < a.length; k++)
          if (!__deepEquals(a[k], b[k])) return false;
        return true;
      case "String": case "Number": case "BigInt": case "Boolean": case "Date":
        return __valueOf(a) === __valueOf(b);
    }
    return __deepObjectEquals(a, b);
  }
  function __pretty(value) {
    try { return JSON.stringify(value); } catch (e) { return __str(value); }
  }
  function __failEq(expected, found, name_opt) {
    var m = "Fail" + "ure";
    if (name_opt) m += " (" + name_opt + ")";
    m += ": expected <" + __pretty(expected) + "> found <" + __pretty(found) + ">";
    __fail(m);
  }
  function __failMsg(msg) { __fail(msg); }

  g.MjsUnitAssertionError = function MjsUnitAssertionError(message_func) {
    var m = typeof message_func === "function" ? message_func() : message_func;
    var e = new Error(m);
    e.name = "MjsUnitAssertionError";
    return e;
  };

  g.fail = function fail(expectedText, found, name_opt) { __failEq(expectedText, found, name_opt); };
  g.failWithMessage = function failWithMessage(message) { __failMsg(message); };
  g.formatFailureText = function (e, f, n) {
    var m = "Fail" + "ure"; if (n) m += " (" + n + ")";
    return m + ": expected <" + __pretty(e) + "> found <" + __pretty(f) + ">";
  };
  g.prettyPrinted = function (v) { return __pretty(v); };
  g.deepEquals = __deepEquals;

  g.assertSame = function (expected, found, name_opt) {
    if (__objectIs(expected, found)) return;
    __failEq(expected, found, name_opt);
  };
  g.assertNotSame = function (expected, found, name_opt) {
    if (!__objectIs(expected, found)) return;
    __fail("not same as " + __pretty(expected) + (name_opt ? " (" + name_opt + ")" : ""));
  };
  g.assertEquals = function (expected, found, name_opt) {
    if (!__deepEquals(found, expected)) __failEq(expected, found, name_opt);
  };
  g.assertNotEquals = function (expected, found, name_opt) {
    if (__deepEquals(found, expected))
      __fail("not equals to " + __pretty(expected) + (name_opt ? " (" + name_opt + ")" : ""));
  };
  g.assertEqualsDelta = function (expected, found, delta, name_opt) {
    if (Math.abs(expected - found) > delta) __failEq(expected + " +- " + delta, found, name_opt);
  };
  g.assertArrayEquals = function (expected, found, name_opt) {
    var start = name_opt ? name_opt + " - " : "";
    g.assertEquals(expected.length, found.length, start + "array length");
    if (expected.length === found.length)
      for (var i = 0; i < expected.length; ++i)
        g.assertEquals(expected[i], found[i], start + "array element at index " + i);
  };
  g.assertPropertiesEqual = function (expected, found, name_opt) {
    if (!__deepObjectEquals(expected, found)) __failEq(expected, found, name_opt);
  };
  g.assertToStringEquals = function (expected, found, name_opt) {
    if (expected !== String(found)) __failEq(expected, found, name_opt);
  };
  g.assertTrue = function (value, name_opt) { g.assertEquals(true, value, name_opt); };
  g.assertFalse = function (value, name_opt) { g.assertEquals(false, value, name_opt); };
  g.assertNull = function (value, name_opt) {
    if (value !== null) __failEq("null", value, name_opt);
  };
  g.assertNotNull = function (value, name_opt) {
    if (value === null) __fail("not null" + (name_opt ? " (" + name_opt + ")" : ""));
  };
  g.assertUndefined = function (value, name_opt) {
    if (value !== undefined) __failEq("undefined", value, name_opt);
  };
  g.assertUndef = g.assertUndefined;
  g.assertNotUndefined = function (value, name_opt) {
    if (value === undefined) __fail("not undefined" + (name_opt ? " (" + name_opt + ")" : ""));
  };

  function __executeCode(code) {
    if (typeof code === "function") return code();
    if (typeof code === "string") return eval(code);
    __failMsg("Given code is neither function nor string, but " + (typeof code) +
              ": <" + __pretty(code) + ">");
  }
  g.assertException = function (e, type_opt, cause_opt) {
    if (type_opt !== undefined) {
      if (typeof type_opt !== "function") __failMsg("assertException: bad type");
      g.assertInstanceof(e, type_opt);
    }
    if (cause_opt instanceof RegExp) {
      if (!e.message || !e.message.match(cause_opt))
        __fail("Error message '" + (e && e.message) + "' does not match " + cause_opt);
    } else if (cause_opt !== undefined) {
      g.assertEquals(cause_opt, e && e.message, "Error message");
    }
  };
  g.assertThrows = function (code, type_opt, cause_opt) {
    if (arguments.length > 1 && type_opt === undefined)
      __failMsg("invalid use of assertThrows, unknown type_opt given");
    if (type_opt !== undefined && typeof type_opt !== "function")
      __failMsg("invalid use of assertThrows, maybe you want assertThrowsEquals");
    try {
      __executeCode(code);
    } catch (e) {
      g.assertException(e, type_opt, cause_opt);
      return;
    }
    var msg = "Did not throw exception";
    if (type_opt !== undefined && type_opt.name !== undefined)
      msg += ", expected " + type_opt.name;
    __failMsg(msg);
  };
  g.assertThrowsEquals = function (fun, val) {
    try {
      fun();
    } catch (e) {
      g.assertSame(val, e);
      return;
    }
    __failMsg("Did not throw exception, expected " + __pretty(val));
  };
  g.assertThrowsAsync = function (promise, type_opt, cause_opt) {
    if (typeof promise === "function") promise = promise();
    return g.assertPromiseResult(
        promise,
        function (res) {
          setTimeout(function () { __fail("<throw>"); }, 0);
        },
        function (e) { g.assertException(e, type_opt, cause_opt); });
  };
  g.assertDoesNotThrow = function (code, name_opt) {
    try {
      __executeCode(code);
    } catch (e) {
      if (e && e.name === "MjsUnitAssertionError") throw e;
      __failMsg("threw an exception: " + (e && (e.message || e)));
    }
  };
  g.assertEarlyError = function (code) {
    try {
      new Function(code);
    } catch (e) {
      g.assertException(e, SyntaxError);
      return;
    }
    __failMsg("Did not throw exception while parsing");
  };
  g.assertDoesntParse = g.assertEarlyError;
  g.assertThrowsAtRuntime = function (code, type_opt) {
    var f = new Function(code);
    if (type_opt !== undefined) g.assertThrows(f, type_opt);
    else g.assertThrows(f);
  };
  g.assertInstanceof = function (obj, type) {
    if (!(obj instanceof type)) {
      var actualTypeName = null;
      try {
        var c = obj && Object.getPrototypeOf(obj).constructor;
        if (typeof c === "function") actualTypeName = c.name || String(c);
      } catch (e) {}
      __failMsg("Object <" + __pretty(obj) + "> is not an instance of <" +
                (type.name || type) + ">" +
                (actualTypeName ? " but of <" + actualTypeName + ">" : ""));
    }
  };
  g.assertUnreachable = function (name_opt) {
    __fail("unreachable" + (name_opt ? " - " + name_opt : ""));
  };
  g.assertContains = function (sub, value, name_opt) {
    if (value == null ? (sub != null) : String(value).indexOf(sub) == -1)
      __failEq("contains '" + String(sub) + "'", value, name_opt);
  };
  g.assertNoMatch = function (regexp, str, name_opt) {
    if (!(regexp instanceof RegExp)) regexp = new RegExp(regexp);
    if (str.match(regexp))
      __fail("should not match '" + regexp + "'" + (name_opt ? " (" + name_opt + ")" : ""));
  };
  g.assertMatches = function (regexp, str, name_opt) {
    if (!(regexp instanceof RegExp)) regexp = new RegExp(regexp);
    if (!str.match(regexp))
      __failEq("should match '" + regexp + "'", str, name_opt);
  };
  g.assertMatch = g.assertMatches;
  g.assertMatchAt = function (regexp, str, name_opt) {
    if (!(regexp instanceof RegExp)) regexp = new RegExp(regexp);
    if (!regexp.test(str))
      __failEq("should match '" + regexp + "'", str, name_opt);
  };
  g.assertPrototypeOf = function (obj, proto, name_opt) {
    if (Object.getPrototypeOf(obj) !== proto)
      __fail("prototype mismatch" + (name_opt ? " (" + name_opt + ")" : ""));
  };

  function __concatenateErrors(stack, exception) {
    if (!exception.stack) exception = new Error(exception);
    if (typeof exception.stack !== "string") return exception;
    exception.stack = stack + "\n\n" + exception.stack;
    return exception;
  }
  g.assertPromiseResult = function (promise, success, failcb) {
    if (success !== undefined && typeof success !== "function")
      __failMsg("assertPromiseResult: success not a function");
    if (failcb !== undefined && typeof failcb !== "function")
      __failMsg("assertPromiseResult: fail not a function");
    if (!(promise instanceof Promise))
      __failMsg("assertPromiseResult: not a Promise");
    var stack = "";
    try { stack = (new Error()).stack || ""; } catch (e) {}
    return promise.then(
        function (result) {
          try {
            if (success !== undefined) success(result);
          } catch (e) {
            setTimeout(function () { throw __concatenateErrors(stack, e); }, 0);
          }
        },
        function (result) {
          try {
            if (failcb === undefined) throw result;
            failcb(result);
          } catch (e) {
            setTimeout(function () { throw __concatenateErrors(stack, e); }, 0);
          }
        });
  };

  g.assertIteratorResult = function (iter, value, done, msg) {
    var r = iter.next();
    if (!__objectIs(r.value, value) || r.done !== done)
      __fail((msg ? msg + ": " : "") + "iteratorResult failed: " + __pretty(r));
  };
  g.assertIteratorDone = function (iter, msg) {
    var r = iter.next();
    if (r.done !== true)
      __fail((msg ? msg + ": " : "") + "expected done, got " + __pretty(r));
  };
  g.assertIteratorNext = function (iter, expected, msg) {
    var r = iter.next();
    if (expected === undefined ? r.done : (!r.done && __objectIs(r.value, expected))) return;
    __fail((msg ? msg + ": " : "") + "iteratorNext failed: " + __pretty(r));
  };

  // V8-optimization introspection: no natives syntax available. Predicates
  // conservatively report "not optimized"; positive-opt asserts fail.
  function __noNatives() {
    __failMsg("mjsunit: optimization introspection requires V8 natives syntax");
  }
  g.V8OptimizationStatus = {
    kIsFunction: 1, kNeverOptimize: 2, kMaybeDeopted: 4, kOptimized: 8,
    kMaglevved: 16, kTurboFanned: 32, kInterpreted: 64, kBaseline: 16384
  };
  g.isNeverOptimizeLiteMode = function () { return false; };
  g.isNeverOptimize = function () { return false; };
  g.isLazy = function () { return false; };
  g.isInterpreted = function () { return false; };
  g.isBaseline = function () { return false; };
  g.isUnoptimized = function () { return true; };
  g.isOptimized = function () { return false; };
  g.isMaglevved = function () { return false; };
  g.isTurboFanned = function () { return false; };
  g.willBeMaglevved = function () { return false; };
  g.willBeTurbofanned = function () { return false; };
  g.topFrameIsInterpreted = function () { return false; };
  g.topFrameIsBaseline = function () { return false; };
  g.topFrameIsMaglevved = function () { return false; };
  g.topFrameIsTurboFanned = function () { return false; };
  g.copyFunctionWithFreshFeedback = function (fn) { return fn; };
  g.assertOptimized = function () { __noNatives(); };
  g.assertMaglevved = function () { __noNatives(); };
  g.assertUnoptimized = function () { /* cannot verify; accept */ };
  g.assertNotMaglevved = function () { /* cannot verify; accept */ };
})();
"""


if __name__ == "__main__":
    main()
