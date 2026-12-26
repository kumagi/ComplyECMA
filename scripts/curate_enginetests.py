#!/usr/bin/env python3
"""curate_enginetests.py — turn the raw harvest into the suite we measure.

  $JSE/enginetests-raw/   everything harvest_enginetests*.py collected
  $JSE/enginetests/       what every engine runs (rebuilt from scratch)
      tests/  harness/  licenses/  SOURCES.md  excluded.json

Two decisions are made here, both by rule and never per engine:

1. Exclusion. A test leaves the suite when it needs something ECMAScript does
   not define. excluded.json records the reason for each one.
2. Harness. A test that only needs its home project's helper files gets the
   real files; shell functions get one shared ES5 implementation
   (corpus/harness/host.js).

Usage: curate_enginetests.py <scan.json from corpus_scan.js> [--syntax syntax.json]
"""
import json
import os
import re
import shutil
import sys
from collections import Counter

JSE = os.path.expanduser(os.environ.get("JSE", "~/develop/jsengines"))
RAW = os.path.join(JSE, "enginetests-raw")
OUT = os.path.join(JSE, "enginetests")
HERE = os.path.dirname(os.path.abspath(__file__))
OURS = os.path.join(HERE, "..", "corpus", "harness")
MOZ = os.environ.get("MOZ", os.path.join(
    JSE, "work/corpus-audit/moz/mozjs-45.0.2/js/src"))
V8 = os.path.join(JSE, "upstream-src/v8/test/mjsunit")
DUK = os.path.join(JSE, "upstream-src/duktape/tests/ecmascript")
GRAAL = os.path.join(JSE, "upstream-src/graaljs/js")
IMPORT_BASE = {"v8": V8, "quickjs": os.path.join(JSE, "upstream-src/quickjs/tests"), "graaljs": GRAAL}
# Taken out of Go and Rust projects by harvest_embedded.js, which already judged
# every case on its own.
EMBEDDED = ("goquickjs", "lumen", "jillclimb", "njs-unit", "otto", "jint", "kodjodevf", "ssrlive", "sandboxjs")
# Files of the engines from javascript-zoo; harvest_zoo.py wrote into their headers
# which helpers they need.
ZOO = ("libjs", "brimstone", "njs", "chakracore", "yantra", "lebjs", "primjs", "echojs", "ant")

FM = re.compile(r"\A/\*---\n(.*?)---\*/\n", re.S)
COMMENT = re.compile(r"/\*.*?\*/|(?<![:\\'\"/])//[^\n]*", re.S)

# --------------------------------------------------------------- exclusion
W = "WebAssembly or asm.js"
SM = "SpiderMonkey shell or debugger internals"
D8 = "V8 / d8 embedder API"
DK = "Duktape-only API"
QJ = "QuickJS std / os modules"
JV = "Java interop"
OLD = "Mozilla-only language extension"
MSG = "Engine-specific stack trace or error text"
GC = "Depends on when garbage is collected"
FN = "Legacy Function.arguments / Function.caller"
EK = "Ekuma's own implementation choices"
HOST = "Host shell or browser behaviour"
PROP = "Proposal that is not part of ECMAScript"
UP = "Disabled or host-bound upstream"
SYN = "Not ECMAScript syntax (V8, JavaScriptCore and Babel all reject it)"
HELP = "Helper file, not a test"
CONS = "No engine outside its own project passes it"

# reason -> free globals that trigger it, for tests from any source
GLOBALS = {
    W: "WebAssembly WasmModuleBuilder asmLink asmCompile USE_ASM assertAsmTypeFail "
       "assertAsmLinkFail assertAsmLinkAlwaysFail isAsmJSModule isAsmJSFunction "
       "isAsmJSCompilationAvailable isAsmJSModuleLoadedFromCache WebAssemblyFunction",
    SM: "Debugger TypedObject SIMD PerfMeasurement parseModule oomTest oomAfterAllocations "
        "oomAtAllocation saveStack getBacktrace gcparam gcstate evalInWorker "
        "offThreadCompileScript runOffThreadScript serialize deserialize isLatin1 "
        "getBuildConfiguration getMaxArgs getSelfHostedValue shapeOf disassemble dis "
        "clone cacheEntry wrapWithProto getModuleEnvironmentNames getModuleEnvironmentValue "
        "getObjectMetadata evalInFrame dumpStack dumpHeap helperThreadCount isSimdAvailable "
        "decompileFunction decompileThis setGCCallback makeFinalizeObserver finalizeCount "
        "nondeterministicGetWeakMapKeys callFunctionWithAsyncStack isCachingEnabled "
        "enableLastWarning getLastWarning clearLastWarning disableLastWarning withSourceHook "
        "getLcovInfo FakeDOMObject intern getJSClass trackedOpts nestedShell findPath byteSize "
        "evalReturningScope cloneAndExecuteScript interruptIf setInterruptCallback "
        "invokeInterruptCallback isProxy isLazyFunction isRelazifiableFunction "
        "assertFloat32 assertRecoveredOnBailout setARMHwCapFlags entryPoints lfRunTypeId "
        "setModuleResolveHook getModuleLoadPath moduleRepo displayName getslx "
        "createMappedArrayBuffer setSharedArrayBuffer getSharedArrayBuffer hasChild line2pc "
        "pc2line backtrace timesAccessed startTraceLogger reportOutOfMemory "
        "allocationMarker getConstructorName lfLocal stackPointerInfo assertNoWarning "
        "assertWarning callFunctionFromNativeFrame enableStackWalkingAssertion "
        "immutablePrototypesEnabled setImmutablePrototype globalPrototypeChainIsMutable "
        "readSPSProfilingStack makeFakePromise terminate throwError PatternBuilders "
        "Pattern Match internalConst reportLargeAllocationFailure sharedConstructor",
    OLD: "uneval toSource StopIteration InternalError Script ParallelArray QName XML "
         "XMLList Namespace __noSuchMethod__ isXMLName",
    D8: "Worker postMessage onmessage externalizeString createExternalizableString "
        "isOneByteString testRunner async_hooks assertOptimized assertMaglevved "
        "isOptimized isInterpreted assertUnoptimized V8OptimizationStatus "
        "performance DOMException queueMicrotask TextDecoder TextEncoder "
        "cputracemark getV8Statistics "
        "assertNotMaglevved isTurboFanned isMaglevved",
    PROP: "ShadowRealm SharedStructType SharedArray",
    DK: "Duktape CBOR Buffer createPlainBuffer bufferToStringRaw isPlainBuffer "
        "valueIsLightFunc stringToBuffer getObjectRefcount sanitizePointers "
        "printableBuffer getBufferTestObjectList printBuffer checksumString "
        "setupPromiseUnhandledCallbacks",
    JV: "java javax Packages JavaImporter JavaAdapter importClass importPackage com org "
        "AbortJS CreateResizableArrayBuffer EnqueueMicrotask",
    HOST: "quit options version document window alert read readbuffer readFile readline "
          "snarf readRelativeToScript loadRelativeToScript os require process write "
          "getElementById TestRunner sourceName",
}
TRIGGER = {}
for _r, _names in GLOBALS.items():
    for _n in _names.split():
        TRIGGER[_n] = _r
ORDER = [W, SM, OLD, D8, PROP, DK, JV, HOST]

# reason -> pattern over the comment-free source
PATTERNS = [
    (W, r"""['"]use asm['"]|wasm-module-builder"""),
    (QJ, r"""['"]qjs:(?:std|os|bjson)['"]"""),
    (SM, r"\bReflect\.parse\b|getSelfHosted"),
    (FN, r"(?<!\bthis)[\w$)\]]\.(?:arguments|caller)\b|[\w$)\]]\[['\"](?:arguments|caller)['\"]\]"),
    (HOST, r"\[object global\]|console\.profile|performance\."),
    (D8, r"%[A-Z]\w+\(|\bd8\.(?!file\.execute)|drainMicrotasks|Realm\.(?:navigate|detach|importValue|evaluate)"),
    (PROP, r"\b(?:allKeyed|allSettledKeyed)\b"),
    (MSG, r"prepareStackTrace|captureStackTrace|stackTraceLimit|\.stack\b|getEvalOrigin"
          r"|\.(?:lineNumber|fileName|columnNumber)\b"),
    (OLD, r"\.(?:toSource|watch|unwatch|toLocaleFormat|quote)\s*\(|__noSuchMethod__|__iterator__"
          r"|\bProxy\.create|\bArray\.(?:slice|map|forEach|filter|every|some|reduce|indexOf|"
          r"lastIndexOf|push|pop|shift|unshift|splice|concat|join|reverse|sort)\s*\("
          r"|\bString\.(?:slice|replace|match|search|split|substr|substring|charAt|"
          r"charCodeAt|indexOf|toLowerCase|toUpperCase|trim|concat)\s*\("
          r"|\.arity\b|RegExp\.multiline|\.__(?:count|parent)__"),
]
PATTERNS = [(r, re.compile(p)) for r, p in PATTERNS]

# These rules read source text, so they can misfire: `self.stack = []` is not a
# stack trace. Candidates are therefore also run (see --probe). One that
# passes on V8, JavaScriptCore, QuickJS and Boa needs nothing engine-specific
# and stays in the suite; corpus/portable.json lists them.
RESCUE = (MSG, FN, OLD, HOST)

# V8 flags that switch on something unshipped
PROP_FLAGS = re.compile(
    r"^// Flags:.*--(?:js-decorators|js-defer-import-eval|harmony-shadow-realm|"
    r"harmony-struct|js-source-phase-imports|shared-string-table|shared-heap|"
    r"js-immutable-arraybuffer|js-await-dictionary|js-regexp-buffer-boundaries|"
    r"js-nonextensible-applies-to-private|js-iterator-includes|js-iterator-chunking|js-error-capturestacktrace|js-joint-iteration)\b", re.M)
D8_FLAGS = re.compile(
    r"^// Flags:.*--(?:throws|expose-externalize-string|expose-async-hooks|"
    r"expose-fast-api|disallow-code-generation-from-strings|jitless|icu-timezone-data|"
    r"no-?experimental|disable-abortjs|fuzzing|jit-fuzzing|parse-only|correctness-fuzzer)",
    re.M)


def upstream_excluded(src, head):
    if src == "spidermonkey":
        m = re.search(r"\|reftest\|\s*(.*)", head)
        if m:
            h = m.group(1).split(" -- ")[0]
            if "TypedObject" in h or "SIMD" in h:
                return SM
            if re.search(r"(?:^|\s)(?:skip|fails|random|silentfail)(?:\s|$)", h) \
                    or re.search(r"skip-if\(xulRuntime\.shell\)", h):
                return UP
    elif src == "spidermonkey-jit":
        m = re.search(r"\|jit-test\|(.*)", head)
        if m and re.search(r"exitstatus|InternalError|too much recursion|out of memory"
                           r"|uncaught exception|valgrind|dump-bytecode|strict\b", m.group(1)):
            return SM
    elif src == "duktape":
        # Upstream metadata, a YAML block /*--- ... ---*/ (older files: JSON).
        # custom/nonstandard: Duktape's own behaviour; skip: upstream does not
        # run it; duktape_config: needs a non-default build; timezone: needs
        # the host clock in that zone.
        meta = " ".join(m.group(1) for m in re.finditer(r"/\*---(.*?)---\*/", head, re.S))
        def on(k):
            return re.search(r'(?:^|\s|")%s"?\s*:\s*true' % k, meta)
        if on("custom") or on("nonstandard"):
            return DK
        if on("skip") or re.search(r'(?:^|\s|")(?:duktape_config|timezone)"?\s*:', meta):
            return UP
    elif src == "v8":
        if PROP_FLAGS.search(head):
            return PROP
        if D8_FLAGS.search(head):
            return D8
    return None


def reason_to_exclude(key, src, body, scan):
    if src in EMBEDDED:
        return None, ""
    head = body[:4000]
    r = upstream_excluded(src, head)
    if r:
        return r, ""
    code = COMMENT.sub("", body)
    free = set(scan.get("free", []))
    if not scan.get("goal"):
        # No AST: fall back to words, only for names that cannot be ordinary.
        free = {n for n in TRIGGER if len(n) > 7 and re.search(r"\b%s\b" % re.escape(n), code)}
    if src in ZOO:
        free -= {"testRunner", "WScript"}      # ours, from corpus/harness/chakra.js
    hit = sorted((ORDER.index(TRIGGER[n]), n) for n in free if n in TRIGGER)
    if key.startswith("spidermonkey-jit/modules/") and "import" in body:
        return SM, "parseModule / module loader"
    if "reflect-parse/" in key:
        return SM, "Reflect.parse"
    if src.startswith("spidermonkey"):
        m = re.search(r"\bfor\s+each\s*\(", code)
        if m or "yield" in free or "'yield' is only" in scan.get("err", ""):
            return OLD, "for each" if m else "legacy generator"
        m = re.search(r"\bexpect(?:ed)?\s*=\s*['\"/]\w*Error:", code)
        if m:
            return MSG, m.group(0)
    if src == "duktape" and "util-buffer.js" in body:
        return DK, "util-buffer.js"
    for r, pat in PATTERNS:
        m = pat.search(code)
        if m:
            return r, m.group(0)[:40].strip()
    # `typeof window` style probes are fine: the name is optional there.
    for _, n in hit:
        uses = len(re.findall(r"(?<![.\w$])%s\b" % re.escape(n), code))
        probes = len(re.findall(r"typeof\s*\(?\s*%s\b" % re.escape(n), code))
        if uses > probes:
            return TRIGGER[n], n
    if re.search(r"\bWeakRef\b|\bFinalizationRegistry\b", code) and re.search(r"\bgc\b", code):
        return GC, ""
    return None, ""


# ----------------------------------------------------------------- helpers
def read(p):
    return open(p, encoding="utf-8", errors="surrogateescape").read()


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, "w", encoding="utf-8", errors="surrogateescape") as f:
        f.write(s)


HARNESS_DONE = {}


def bundle(name, make):
    if name not in HARNESS_DONE:
        text = make()
        HARNESS_DONE[name] = bool(text)
        if text:
            write(os.path.join(OUT, "harness", name), text)
    return [name] if HARNESS_DONE[name] else []


def sm_shell(dirs):
    """Mozilla's runner loads shell.js from the root down to the test."""
    inc = ["sm-prelude.js"]
    for i in range(len(dirs) + 1):
        rel = "/".join(dirs[:i])
        p = os.path.join(MOZ, "tests", rel, "shell.js")
        if os.path.isfile(p) and os.path.getsize(p):
            name = "sm-" + ("-".join(dirs[:i]) or "root") + "-shell.js"
            inc += bundle(name, lambda p=p: patch_sm(read(p)))
    return inc


def patch_sm(s):
    # Assigning undeclared names breaks strict-mode tests.
    s = s.replace("\ngFailureExpected = false;", "\nvar gFailureExpected = false;")
    # ssrlive's parser wants the brace of an anonymous function on the same line.
    return re.sub(r"(\bfunction\s*\([^()\n]*\))[ \t]*\n\s*\{", r"\1 {", s)


LIB = re.compile(r"""^[ \t]*load\(\s*(libdir\s*\+\s*)?["']([^"']+)["']\s*\)\s*;?""", re.M)


def jit_lib(rel, is_lib, seen):
    """Includes for load(libdir + "x") / load("ecma_5/..."), dependencies first."""
    p = os.path.normpath(os.path.join(MOZ, "jit-test/lib" if is_lib else "tests", rel))
    if not os.path.isfile(p):
        return None
    if p in seen:
        return []
    seen.add(p)
    text = read(p)
    inc = []
    for m in LIB.finditer(text):
        sub = jit_lib(m.group(2), bool(m.group(1)), seen)
        if sub is None:
            return None
        inc += sub
    name = "sm-" + re.sub(r"[^\w.]+", "-", os.path.relpath(p, MOZ)
                          .replace("jit-test/lib/", "lib-").replace("tests/", "")
                          .replace("/shell.js", "-shell.js"))
    return inc + bundle(name, lambda: patch_sm(text))


V8_HELPER = re.compile(r"""d8\.file\.execute\(\s*["']test/mjsunit/([^"']+)["']\s*\)|"""
                       r"""(?<![.\w])load\(\s*["']test/mjsunit/([^"']+)["']\s*\)""", re.M)
DUK_INC = re.compile(r"/\*@include (util-[\w-]+\.js)@\*/")
IMPORT = re.compile(r"""((?:^|[\s;}])(?:import|export)\b[^'"\n;]*?|\bfrom\s*|\bimport\(\s*)(["'])"""
                    r"""(\.{0,2}/?[\w./-]+\.(?:mjs|js|json|txt))\2""", re.M)


def upstream_file(src, rel, spec):
    base = IMPORT_BASE.get(src)
    if not base:
        return None
    p = os.path.normpath(os.path.join(base, os.path.dirname(rel), spec))
    return p if p.startswith(base) and os.path.isfile(p) else None


def fixture_name(src, path):
    stem, ext = os.path.splitext(os.path.basename(path))
    parent = os.path.basename(os.path.dirname(path))
    return f"{parent}-{stem}_FIXTURE{'.js' if ext == '.mjs' else ext}"


def link_imports(src, rel, text, outdir, seen, test=None):
    """Copy imported files beside the test as *_FIXTURE.*, recursively."""
    missing = []

    def sub(m):
        p = upstream_file(src, rel, m.group(3))
        if not p:
            missing.append(m.group(3))
            return m.group(0)
        if p == test:       # the test importing itself, maybe through a cycle
            return f"{m.group(1)}{m.group(2)}./{os.path.splitext(os.path.basename(p))[0]}.js{m.group(2)}"
        name = fixture_name(src, p)
        if p not in seen:
            seen.add(p)
            base = IMPORT_BASE[src]
            body, miss = link_imports(src, os.path.relpath(p, base), read(p), outdir, seen, test)
            missing.extend(miss)
            write(os.path.join(outdir, name), body)
        return f"{m.group(1)}{m.group(2)}./{name}{m.group(2)}"
    return IMPORT.sub(sub, text), missing


GRAAL_LOAD = re.compile(r"""^[ \t]*load\(\s*["']([^"'\n]+\.js)["']\s*\)\s*;?""", re.M)


def graal_loads(text, base, inc):
    """Strip load() lines; the files other than assert.js become includes."""
    for n in GRAAL_LOAD.findall(text):
        p = next((q for q in (os.path.normpath(os.path.join(d, n)) for d in (base, GRAAL))
                  if q.startswith(GRAAL) and os.path.isfile(q)), None)
        if p is None:
            return None
        # iteratorhelper_common.js loads the other one only where AsyncIterator exists.
        if os.path.basename(p) in ("assert.js", "asynciteratorhelper_common.js"):
            continue
        lib = graal_loads(read(p), os.path.dirname(p), inc)
        if lib is None:
            return None
        inc += [x for x in bundle("graaljs-" + os.path.basename(p), lambda: lib) if x not in inc]
    return GRAAL_LOAD.sub("", text)


NEG_TYPES = {}


SETUP = "complyecma-setup_FIXTURE.js"


def setup_fixture(inc, outdir):
    """Imports run before the importing module's body, so dependencies that
    use the harness need it loaded by an even earlier import."""
    parts = [read(os.path.join(OUT, "harness", n)) for n in ["sta.js"] + inc]
    write(os.path.join(outdir, SETUP), "\n".join(parts) + "\nglobalThis.__ceShared = __ce;\n")


def convert_test262(info, body, names, meta):
    """Tests written for test262's own harness: they get that and nothing of ours."""
    if re.search(r"\bsetTimeout\b", COMMENT.sub("", body)):
        return None, (HOST, "setTimeout")
    for n in names:
        bundle(n, lambda n=n: read(os.path.join(JSE, "test262/harness", n[len("t262-"):])))
    flags = [f for f in meta["flags"].split() if f in ("onlyStrict", "raw", "async")]
    if "onlyStrict" not in flags and "raw" not in flags:
        flags.insert(0, "noStrict")
    fm = ["/*---"] + [l for l in info if l.startswith(("description:", "info:"))]
    fm += ["includes: [" + ", ".join(names) + "]", "flags: [" + ", ".join(flags) + "]"]
    if "negative" in meta:
        phase, kind = meta["negative"].split(",")
        fm += ["negative:", "  phase: " + phase, "  type: " + kind]
    return "\n".join(fm + ["---*/"]) + "\n" + body, None


def convert(key, src, rel, info, body, scan, parses=True):
    """-> (text, None) or (None, (reason, detail))"""
    flags, negative, expected = [], None, None
    inc = ["host.js"]
    head = body[:4000]
    goal = scan.get("goal") or "script"
    is_async = bool(scan.get("async"))

    if src == "spidermonkey":
        inc += sm_shell(rel.split("/")[:-1]) + ["sm-shell.js"]
        for m in LIB.finditer(body):
            sub = jit_lib(m.group(2), bool(m.group(1)), set())
            if sub is None:
                return None, (UP, "missing " + m.group(2))
            inc += [x for x in sub if x not in inc]
        if rel.endswith("-n.js"):
            negative = NEG_TYPES.get(key)
            if not negative:
                return None, (CONS, "expected error type is ambiguous")
    elif src == "spidermonkey-jit":
        inc += ["sm-prelude.js", "jit-prologue.js"]
        seen = set()
        for m in LIB.finditer(body):
            sub = jit_lib(m.group(2), bool(m.group(1)), seen)
            if sub is None:
                return None, (UP, "missing " + m.group(2))
            inc += [x for x in sub if x not in inc]
        inc.append("sm-shell.js")
        m = re.search(r"\|jit-test\|.*?\berror:\s*([^;\n]*)", head)
        if m:
            t = re.match(r"(\w*Error)\b", m.group(1))
            if t:
                negative = t.group(1)
            elif "is not defined" in m.group(1) or "lexical" in m.group(1):
                negative = "ReferenceError"
            elif re.search(r"is null|is undefined", m.group(1)):
                negative = "TypeError"
            else:
                return None, (MSG, m.group(1)[:40])
        if re.search(r"\|jit-test\|.*\bmodule\b", head):
            goal = "module"
    elif src == "jerryscript":
        inc.append("jerry.js")
    elif src == "quickjs":
        inc.append("quickjs.js")
    elif src == "duktape":
        inc.append("duktape.js")
        for n in dict.fromkeys(DUK_INC.findall(body)):
            if n != "util-promise.js":
                inc += bundle("duktape-" + n, lambda n=n: read(os.path.join(DUK, n)))
        m = re.search(r"\n;__dukVerifyOutput\((.*)\);\n\Z", body, re.S)
        if m:
            expected = m.group(1)
            body = body[:m.start()] + "\n"
    elif src in ZOO:
        meta = dict(l.split("=", 1) for l in info if re.match(r"(?:includes|flags|output|negative)=", l))
        names = [n for n in meta.get("includes", "").split(",") if n]
        if "flags" in meta:
            return convert_test262(info, body, names, meta)
        inc += names
        if meta.get("output") == "pass":
            body = "__ce.wantPass = true;\n" + body
        elif "output" in meta:
            expected = meta["output"]
    elif src in EMBEDDED:
        inc.append("embedded.js")
        is_async = "checkAsync(" in body
    elif src == "graaljs":
        if "Realm." in body:
            inc.append("mjsunit.js")            # has V8's Realm
        inc.append("graaljs.js")
        if any(l.startswith("description:") and l.endswith(".mjs") for l in info):
            goal = "module"
        body = graal_loads(body, os.path.join(GRAAL, os.path.dirname(rel)), inc)
        if body is None or rel == "global_eval_var.js" or re.search(r"(?<![.\w])load\(", COMMENT.sub("", body)):
            return None, (HOST, "load() while the test runs")
    elif src in ("v8", "rhino"):
        inc.append("mjsunit.js")
        for a, b in V8_HELPER.findall(body):
            n = a or b
            if n in ("mjsunit.js", "test-async.js"):
                continue
            p = os.path.join(V8, n)
            if not os.path.isfile(p) or re.search(r"%[A-Z]\w+\(|WebAssembly|Worker", read(p)):
                return None, (D8, n)
            inc += [x for x in bundle("v8-" + n.replace("/", "-"), lambda p=p: read(p))
                    if x not in inc]
        left = V8_HELPER.sub("", COMMENT.sub("", body))
        if re.search(r"(?<![.\w])load\(", left):
            return None, (HOST, "load() of a file outside the suite")
        if re.search(r"Flags:.*--use-strict", head):
            scan = dict(scan, strict=True)

    outdir = os.path.dirname(os.path.join(OUT, "tests", key))
    if src in IMPORT_BASE and IMPORT.search(body):
        stem = "./" + os.path.basename(rel)[:-3]
        me = upstream_file(src, rel, stem + ".mjs") or upstream_file(src, rel, stem + ".js")
        body, missing = link_imports(src, rel, body, outdir, set(), me)
        if missing:
            return None, (UP, "missing " + missing[0])
        is_async = True
        if goal == "module":
            setup_fixture(inc, outdir)
            body = 'import "./%s";\n' % SETUP + body

    if src == "graaljs" and re.search(r"""['"]\.{1,2}/[\w./-]+\.mjs['"]""", COMMENT.sub("", body)):
        return None, (UP, "imports a computed file name")
    if goal == "module":
        flags.append("module")
    else:
        # Every source suite runs its files once, as sloppy scripts, unless
        # the file itself opts in to strict mode.
        flags.append("onlyStrict" if scan.get("strict") else "noStrict")
    if negative:
        is_async = False
    if is_async:
        flags.append("async")

    fm = ["/*---"] + [l for l in info if l.startswith(("description:", "info:"))]
    fm.append("includes: [" + ", ".join(inc) + "]")
    fm.append("flags: [" + ", ".join(flags) + "]")
    if negative:
        phase = "parse" if negative == "SyntaxError" and not parses else "runtime"
        fm += ["negative:", "  phase: " + phase, "  type: " + negative]
    fm.append("---*/")
    tail = "\n;__ce.end(%s%s);\n" % (expected or "undefined", ", $DONE" if is_async else "")
    if negative:
        tail = ""   # a missing exception is the failure
    return "\n".join(fm) + "\n" + body + tail, None


# Scripts read one by one and found to ask for more than ECMAScript does. That only Ekuma
# passes a test is no reason by itself: many of those show real bugs of the others.
DATED = {"jillclimb/format_object/embedding/no_ambient_clock.js"}
SCRIPTS_OUT = {
    "temporal-namespace/string-and-json.js": (EK, "order of the properties of Temporal"),
    "general/binary-global-descriptors-and-own-keys.js": (EK, "order of the global properties"),
    "general/lazy-globals-and-prototypes.js": (EK, "order of the global properties"),
    "date/parse-24h-submillisecond.js": (EK, "Date.parse of strings outside the standard format"),
    "date/parse-legacy-formats.js": (EK, "Date.parse of strings outside the standard format"),
    "for-in/array-mutation-during-enumeration.js":
        (EK, "for-in visiting properties added on the way, which the standard leaves open"),
    "general/array-tolocalestring-join-cycle.js":
        (EK, "one cycle check for join and toLocaleString; the standard has none"),
    "json/stringify-proxy-huge-length.js": (EK, "throws before reading elements the standard reads"),
    "class-fields/private-is-extensible-order.js":
        (PROP, "decorators, private names on non-extensible objects"),
    "general/private-elements-consult-a-proxy-s-isextensible-trap.js":
        (PROP, "private names on non-extensible objects"),
    "general/function-prototype-tostring-native-accessor-names.js": (PROP, "decorators"),
    "direct-eval/arguments-in-class-heritages-computed-keys-and-decorators.js": (PROP, "decorators"),
    "super-inline/home-object-super-eval.js": (PROP, "decorators"),
}


def curate_scripts(portable):
    """ekuma's testdata/scripts, minus the non-ECMAScript part, with an ES5 harness.

    Upstream keeps tests of its own limits and stack traces under ekuma/."""
    src, out = os.path.join(JSE, "ekuma/testdata/scripts"), os.path.join(JSE, "scripts-suite")
    for d in ("harness", "testdata"):
        shutil.rmtree(os.path.join(out, d), ignore_errors=True)
    shutil.copytree(os.path.join(HERE, "..", "corpus", "scripts-harness"), os.path.join(out, "harness"))
    excluded, kept = {}, 0
    for dp, _, files in os.walk(src):
        for f in files:
            p = os.path.join(dp, f)
            rel = os.path.relpath(p, src)
            why = None
            if f.endswith(".js") and "_FIXTURE" not in f:
                if rel.startswith("ekuma/"):
                    why = (EK, rel)
                elif rel.startswith("decorat"):
                    why = (PROP, "decorators")
                elif rel.startswith("regexp-buffer-boundaries/"):
                    why = (PROP, "RegExp buffer boundaries")
                elif rel in SCRIPTS_OUT:
                    why = SCRIPTS_OUT[rel]
                else:
                    m = dict((r, q) for r, q in PATTERNS if r in (MSG, FN))
                    code = COMMENT.sub("", read(p))
                    for r, q in m.items():
                        hit = q.search(code)
                        if hit:
                            why = (r, hit.group(0))
                if why and why[0] in RESCUE and "scripts:" + rel in portable:
                    why = None
                kept += why is None
            if why:
                excluded[rel] = {"reason": why[0], "detail": why[1]}
            else:
                write(os.path.join(out, "testdata/scripts", rel), read(p))
    with open(os.path.join(out, "excluded.json"), "w") as f:
        json.dump(excluded, f, indent=0, sort_keys=True)
    print("scripts: kept", kept, "excluded", len(excluded),
          dict(Counter(v["reason"] for v in excluded.values())))


def main():
    global NEG_TYPES
    if sys.argv[1] == "--scripts-only":
        return curate_scripts(set(json.load(open(os.path.join(HERE, "..", "corpus", "portable.json")))))
    scan = json.load(open(sys.argv[1]))
    syntax = {}
    if "--syntax" in sys.argv:
        syntax = json.load(open(sys.argv[sys.argv.index("--syntax") + 1]))
    here = lambda n: os.path.join(HERE, "..", "corpus", n)
    if os.path.exists(here("negative_types.json")):
        NEG_TYPES = json.load(open(here("negative_types.json")))
    portable = set(json.load(open(here("portable.json")))) if os.path.exists(here("portable.json")) else set()
    probe = [] if "--probe" in sys.argv else None
    consensus = json.load(open(here("consensus.json"))) if os.path.exists(here("consensus.json")) else {}

    for d in ("tests", "harness"):
        shutil.rmtree(os.path.join(OUT, d), ignore_errors=True)
    os.makedirs(os.path.join(OUT, "harness"))
    for f in sorted(os.listdir(OURS)):
        shutil.copy(os.path.join(OURS, f), os.path.join(OUT, "harness", f))
    shutil.copy(os.path.join(JSE, "test262/harness/doneprintHandle.js"),
                os.path.join(OUT, "harness"))
    shutil.copytree(os.path.join(RAW, "licenses"), os.path.join(OUT, "licenses"), dirs_exist_ok=True)

    excluded, kept = {}, Counter()
    for f in ("graaljs-excluded.json", "embedded-excluded.json", "zoo-excluded.json"):   # judged when harvested
        if os.path.exists(os.path.join(RAW, f)):
            excluded.update(json.load(open(os.path.join(RAW, f))))
    for key in sorted(scan):
        src, rel = key.split("/", 1)
        text = read(os.path.join(RAW, "tests", key))
        m = FM.match(text)
        info, body = m.group(1).split("\n"), text[m.end():]
        s = scan[key]
        base = os.path.basename(rel)
        why = None
        if (src == "duktape" and base.startswith("util-")) or \
           (src == "v8" and ("skip" in base or base in ("mjsunit.js",))) or \
           (src == "quickjs" and base.startswith("fixture_")) or \
           (src == "v8" and re.search(r"(?:^|/)(?:test-async|typedarray-helpers|huge-typedarrays-helpers|value-helper)\.js$", rel)):
            why = (HELP, "")
        if not why and any("qjs:" in l and l.startswith("flags") for l in info):
            why = (QJ, "interrupt handler")
        if not why:
            r, d = reason_to_exclude(key, src, body, s)
            if r in RESCUE and key in portable:
                r = None
            if r in RESCUE and probe is not None:
                probe.append(key)
                r = None
            if r:
                why = (r, d)
        if not why and not s.get("goal") and syntax.get(key) is False \
                and "|jit-test|" not in body[:4000] and not rel.endswith("-n.js"):
            why = (SYN, s.get("err", "")[:60])
        if not why and key in consensus:
            why = (CONS, consensus[key])
        if not why and key in DATED:
            why = (UP, "expects the date it was recorded on")
        if not why:
            out, why = convert(key, src, rel, info, body, s, syntax.get(key, True))
        if why:
            excluded[key] = {"reason": why[0], "detail": why[1]}
            continue
        write(os.path.join(OUT, "tests", key), out)
        kept[src] += 1

    if probe is not None:
        with open("probe.json", "w") as f:
            json.dump(probe, f)
        print("probe.json:", len(probe), "candidates")
    with open(os.path.join(OUT, "excluded.json"), "w") as f:
        json.dump(excluded, f, indent=0, sort_keys=True)
    by = Counter(v["reason"] for v in excluded.values())
    dropped = Counter(k.split("/")[0] for k in excluded)
    print("kept", sum(kept.values()), dict(kept))
    print("excluded", len(excluded), dict(dropped))
    for r, n in by.most_common():
        print(f"  {n:5d}  {r}")
    curate_scripts(portable)


if __name__ == "__main__":
    main()
