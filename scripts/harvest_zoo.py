#!/usr/bin/env python3
"""harvest_zoo.py — regression tests that engines of javascript-zoo keep as files.

  harvest_zoo.py <checkouts dir> <raw tests dir> [source ...]

<checkouts dir>/<source> is a checkout of the project at the commit engines.yaml
pins. Writes <raw>/<source>/**.js, each with a header that names source, license
and revision, and <raw>/../zoo-excluded.json with a reason for every file left out.

The header may carry what curate_enginetests.py cannot see in the text:
  includes=a.js,b.js   helper files of corpus/harness
  flags=...            of test262's format, for the sources that use it
  output=pass|<json>   what the script must have printed
Tests that need the shell, the JIT or the garbage collector of their engine are
left out here. Whether a test is right is judged later, by running it: one
that no engine outside its project passes does not count.
"""
import json
import os
import re
import sys

import yaml

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, RAW = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3:]
REV = {e["id"]: str(e.get("commit", ""))[:8] for e in yaml.safe_load(open(os.path.join(HERE, "../engines.yaml")))}

HOST = "Host shell or browser behaviour"
GC = "Depends on when garbage is collected"
MSG = "Engine-specific stack trace or error text"
JIT = "The engine's own compiler, shell or internals"
PROP = "Proposal that is not part of ECMAScript"
UP = "Disabled or host-bound upstream"
HELP = "Helper file, not a test"
W = "WebAssembly or asm.js"
BIG = "Too large to publish"
TIME = "Depends on the current date or on timing"

excluded, count = {}, {}
COMMENT = re.compile(r"/\*.*?\*/|(?<![:\\'\"/])//[^\n]*", re.S)


def read(p):
    b = open(p, "rb").read()
    if b[:2] in (b"\xff\xfe", b"\xfe\xff"):
        return b.decode("utf-16", "replace")
    return b.decode("utf-8-sig", "surrogateescape").replace("\r\n", "\n")


def walk(root):
    for dp, dirs, files in os.walk(root):
        dirs.sort()
        for f in sorted(files):
            full = os.path.join(dp, f)
            yield os.path.relpath(full, root), full


def clean(rel):
    """File names the measuring side can take: no spaces, brackets or globs."""
    return re.sub(r"[^\w./+-]+", "_", os.path.splitext(rel)[0]) + ".js"


def drop(src, rel, why, detail=""):
    excluded[f"{src}/{clean(rel)}"] = {"reason": why, "detail": detail}


def put(src, lic, rel, text, includes=(), flags="", output=None, engine=None, extra=""):
    p = os.path.join(RAW, src, clean(rel))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    head = [f"description: {src} {rel}", f"info: source={src} license={lic} rev={REV.get(engine or src, '')}"]
    if includes:
        head.append("includes=" + ",".join(includes))
    if flags:
        head.append("flags=" + flags)
    if output is not None:
        head.append("output=" + output)
    if extra:
        head.append(extra)
    with open(p, "w", encoding="utf-8", errors="surrogateescape") as f:
        f.write("/*---\n" + "\n".join(head) + "\n---*/\n" + text)
    count[src] = count.get(src, 0) + 1


def first(rules, code):
    for why, pat in rules:
        m = re.search(pat, code)
        if m:
            return why, m.group(0)[:60].strip().replace("\n", " ")
    return None


# ------------------------------------------------------------------- sources
def libjs(root):
    base = os.path.join(root, "Tests/LibJS/Runtime")
    rules = [
        (JIT, r"\bjit\.|compareCompiledWithInterpreter|\brunQueuedPromiseJobs\b|\bparkSourceTexts\b|\bhaveSameShape\b"
              r"|\baddressOf\b|\baddEnginePrivateProperty\b|\bevaluateSource\b|\brunAsyncWaitJobs\b"
              r"|\bcollectGarbageOnEveryAllocation\b|\brunAfterMovingCollection\b"),
        (GC, r"\bmarkAsGarbage\b|\bgetWeak(?:Map|Set)Size\b"),
        (HOST, r"\bsetTimeZone\b|\bparseWebAssembly\b|__reportTest__|\bloadLocalFile\b"),
        (MSG, r"\.stack\b|\bcaptureStackTrace\b"),
    ]
    for rel, full in walk(base):
        if not rel.endswith((".js", ".mjs")):
            continue
        text = read(full)
        if os.path.basename(rel) in ("test-common.js", "test-common-tests.js") or rel.startswith("3rdparty/"):
            drop("libjs", rel, HELP)
            continue
        if rel.startswith("jit/"):
            drop("libjs", rel, JIT, "jit/")
            continue
        code = COMMENT.sub("", text)
        if rel.startswith("modules/") or re.search(r"^\s*(?:import\s*[\w{*\"']|export\s)", code, re.M):
            drop("libjs", rel, HOST, "its module loader")
            continue
        why = first(rules, code)
        if why:
            drop("libjs", rel, *why)
            continue
        put("libjs", "BSD-2-Clause", rel, text, ["libjs.js"])


T262 = re.compile(r"\A(.*?)/\*---\n(.*?)---\*/\n?", re.S)


def test262_format(src, lic, base, rules, engine=None):
    for rel, full in walk(base):
        if not rel.endswith(".js"):
            continue
        if "_FIXTURE" in rel:
            drop(src, rel, HELP)
            continue
        text = read(full)
        m = T262.match(text)
        if not m:
            drop(src, rel, HELP, "no test262 header")
            continue
        meta = yaml.safe_load(re.sub(r"(?m)^:.*$", "", m.group(2))) or {}   # one file of njs has a nameless key
        name = re.sub(r"\.t\.js$", ".js", rel)
        why = first(rules, m.group(2) + COMMENT.sub("", text[m.end():]))
        if why:
            drop(src, name, *why)
            continue
        inc = ["t262-assert.js"] + ["t262-" + i for i in meta.get("includes") or []]
        if any(not re.search(r"-(?:assert|compareArray|propertyHelper)\.js$", i) for i in inc):
            drop(src, name, HOST, "needs " + inc[-1])
            continue
        neg = meta.get("negative")
        if neg and "type" not in neg:
            drop(src, name, HOST, "expects the shell to end in some way")
            continue
        extra = f"negative={neg['phase']},{neg['type']}" if neg else ""
        flags = list(meta.get("flags") or [])
        if "module" in flags or re.search(r"^\s*(?:import\s*[\w{*\"']|export\s)", COMMENT.sub("", text), re.M):
            drop(src, name, HOST, "its module loader")
            continue
        # the license of the file stands before its header
        put(src, lic, name, m.group(1) + text[m.end():], inc, " ".join(flags) or "none", extra=extra, engine=engine)


def brimstone(root):
    test262_format("brimstone", "MIT", os.path.join(root, "tests/integration"),
                   [(HOST, r"\$262\.createRealm\(\)\.gc")])


def njs(root):
    test262_format("njs", "BSD-2-Clause", os.path.join(root, "test/js"), [
        (HOST, r"\bnjs\b|\bBuffer\b|\bprocess\b|\brequire\(|\bngx\b|\bfs\b|\bTextDecoder\b|\bTextEncoder\b|paths:\s*\[\s*test"),
        (MSG, r"\.stack\b"),
    ])


def chakracore(root):
    base = os.path.join(root, "test")
    skip_dir = re.compile(r"^(?:262|AsmJs|AsmJSFloat|ASMJSParser|Asm\w*|wasm|wasm\.simd|WasmSpec.*|native-tests|benchmarks|"
                          r"Debugger|DebuggerCommon|ConfigParsing|PerfHint|UnitTestFramework|logs|RWC|TTBasic|TTExecuteBasic|"
                          r"StackTrace|Generated|es6module)(?:/|$)")
    rules = [
        (W, r"""['"]use asm['"]|\bWebAssembly\b"""),
        (GC, r"\bCollectGarbage\b"),
        (MSG, r"\.stack\b|stackTraceLimit|\.description\b|\bError\.x\b"),
        (HOST, r"WScript\.(?!Echo\b|SetTimeout\b|ClearTimeout\b|LoadScriptFile\b|Arguments\b|Platform\b)\w+|"
               r"\b(?:ActiveXObject|readbuffer|Debug|SCA|ImageData|Loader)\b\s*[.(]|\bScriptEngine\w*\(|"
               r"\bchakra\w*\b|%\w+\(|\bJsBuiltIn\b|"
               r"\btestRunner\.(?!run\b|runTests\b)\w+|\bassert\.(?:throws_|_is|join|error|sameValue)\w*"),
        (PROP, r"\bSIMD\b"),
    ]
    framework = re.compile(
        r"(?:if\s*\([^\n{]*\)\s*\{?[^\n]*\n)?[ \t]*(?:this\.)?WScript\.LoadScriptFile\(\s*[\"'][^\"'\n]*UnitTestFramework(?:\\\\|/)"
        r"UnitTestFramework\.js[\"'][^\n)]*\)\s*;?[^\n]*\n(?:[ \t]*\}[ \t]*\n)?")
    seen = {}
    for rel, full in walk(base):
        if os.path.basename(rel) != "rlexe.xml":
            continue
        d = os.path.dirname(rel)
        for t in re.findall(r"<test>(.*?)</test>", re.sub(r"<!--.*?-->", "", read(full), flags=re.S), re.S):
            get = lambda tag: (re.search(rf"<{tag}>(.*?)</{tag}>", t, re.S) or [None, ""])[1].strip()
            f, bl, fl, tags = get("files"), get("baseline"), get("compile-flags"), get("tags")
            if f:
                seen.setdefault(os.path.normpath(os.path.join(d, f)), []).append((bl, fl, tags))
    # names on disk, whatever the case in rlexe.xml
    disk = {rel.lower(): (rel, full) for rel, full in walk(base)}
    for name, runs in sorted(seen.items()):
        if name.lower() not in disk or not name.lower().endswith(".js"):
            continue
        rel, full = disk[name.lower()]
        if skip_dir.match(rel):
            drop("chakracore", rel, JIT, rel.split("/")[0] + "/")
            continue
        # Switches that change the language or the output, against those that steer the compiler.
        ok = [r for r in runs if not re.search(r"(?i)-(?:Intl|wasm|debug|testtrace|trace|dump|forceStrict|ES6\w*-|"
                                               r"ExtendedErrorStack|Error|es7|recycler|collect|profile|stat|TTD|verbose|ES\w+-)", r[1])
              and not re.search(r"(?i)exclude_test\b|fail", r[2])]
        if not ok:
            drop("chakracore", rel, JIT, runs[0][1][:50])
            continue
        if os.path.getsize(full) > 200000:
            drop("chakracore", rel, BIG)
            continue
        text = read(full)
        code = COMMENT.sub("", text)
        inc = ["chakra.js"]
        utf = "UnitTestFramework" in code
        if utf:
            text = framework.sub("\n", text)
            code = COMMENT.sub("", text)
        if re.search(r"\bLoadScriptFile\b|\bLoadScript\b", code):
            drop("chakracore", rel, HOST, "loads another file")
            continue
        why = first(rules, code)
        if why:
            drop("chakracore", rel, *why)
            continue
        bl, fl, _ = sorted(ok, key=lambda r: len(r[1]))[0]
        if utf:
            out = "pass"
        elif bl:
            q = disk.get(os.path.normpath(os.path.join(os.path.dirname(rel), bl)).lower())
            if not q or os.path.getsize(q[1]) > 100000:
                drop("chakracore", rel, BIG if q else UP, bl)
                continue
            want = read(q[1])
            # An uncaught error ends some of them: the shell prints it with file and line.
            if re.search(r"\.js, line \d+|\(\w+\.js:\d+|^\s+at .*\(", want, re.M) or re.search(r"(?m)^\s*(?:Bailout|Testtrace|TRACE)", want):
                drop("chakracore", rel, MSG, "the shell's own output")
                continue
            out = json.dumps(want)
        else:
            out = "pass"
        put("chakracore", "MIT", rel, text, inc, output=out)


def yantra(root):
    base = os.path.join(root, "YantraJS.Core.Tests/Generator/Files")
    rules = [(HOST, r"\bclr\b|\brequire\(|^\s*(?:import|export)\s"), (MSG, r"\.stack\b")]
    for rel, full in walk(base):
        if not rel.endswith(".js"):
            continue
        text = read(full)
        why = first(rules, COMMENT.sub("", text))
        if why:
            drop("yantra", rel, *why)
        elif not re.search(r"\bassert\b|\bthrow\b", text):
            drop("yantra", rel, UP, "checks nothing")
        else:
            put("yantra", "Apache-2.0", rel, text, ["zoo-assert.js"])


def lebjs(root):
    base = os.path.join(root, "tests")
    for rel, full in walk(base):
        if not rel.endswith(".js"):
            continue
        text = read(full)
        if "Test." not in text:
            drop("lebjs", rel, UP, "checks nothing")
        else:
            put("lebjs", "Apache-2.0", rel, text, ["zoo-assert.js"])


def primjs(root):
    base = os.path.join(root, "testing/quickjs/compiler/unit_test")
    rules = [(HOST, r"\blynx\b|\brequire\(|\bstd\.|\bos\.|\bdebugger\b"), (GC, r"\bgc\(|\bFinalizationRegistry\b"),
             (MSG, r"\.stack\b")]
    for rel, full in walk(base):
        if not rel.endswith(".js"):
            continue
        text = read(full)
        why = first(rules, COMMENT.sub("", text))
        if why:
            drop("primjs", rel, *why)
        elif not re.search(r"(?i)\bassert\w*\(|\bthrow\b", text):
            drop("primjs", rel, UP, "checks nothing")
        else:
            put("primjs", "Apache-2.0", rel, text, ["zoo-assert.js"])


def echojs(root):
    base = os.path.join(root, "test")
    rules = [(HOST, r"\brequire\(|\bprocess\b|\b__ejs\b|^\s*(?:import|export)\s|\bsetInterval\b"), (MSG, r"\.stack\b"),
             (TIME, r"\bDate\(\)|new Date\b(?!\s*\(\s*[\w'\"])")]
    for f in sorted(os.listdir(base)):
        full = os.path.join(base, f)
        if not f.endswith(".js") or not os.path.isfile(full):
            continue
        text = read(full)
        want = os.path.join(base, "expected", f + ".expected-out")
        if re.search(r"^//\s*(?:skip-if: true|xfail)", text, re.M):
            drop("echojs", f, UP)
            continue
        why = first(rules, COMMENT.sub("", text))
        if why:
            drop("echojs", f, *why)
        elif not os.path.exists(want):
            drop("echojs", f, UP, "no expected output")
        elif re.search(r"\[Function|^\S*\s*\[ | \{\}|\{ |^\[\w*Error\b|^\[\]$", read(want), re.M):
            drop("echojs", f, HOST, "how console.log shows objects")
        else:
            put("echojs", "MIT", f, text, ["zoo-assert.js"], output=json.dumps(read(want)))


def ant(root):
    base = os.path.join(root, "examples/spec")
    rules = [(HOST, r"\bAnt\b|\bprocess\b|\brequire\(|\bfetch\(|\bnavigator\b|\bBuffer\b|\bstructuredClone\b|from\s+['\"](?!\./helpers)"
                    r"|\bqueueMicrotask\b|\bset(?:Interval|Immediate)\b|\bAbort\w+\b|\bimport\s*\(|\bimport\.meta\b|\bconsole\.(?!log\b)"),
             (PROP, r"\bAsyncContext\b|\bObservable\b"), (MSG, r"\.stack\b")]
    for f in sorted(os.listdir(base)):
        full = os.path.join(base, f)
        if not f.endswith(".js") or f == "helpers.js":
            continue
        text = read(full)
        why = first(rules, COMMENT.sub("", text))
        if why:
            drop("ant", f, *why)
            continue
        if "./helpers" not in text:
            drop("ant", f, UP, "checks nothing")
            continue
        body = re.sub(r"^\s*import\s*\{[^}]*\}\s*from\s*['\"]\./helpers(?:\.js)?['\"]\s*;?", "", text, flags=re.M)
        if re.search(r"^\s*(?:import\s*[\w{*\"']|export\s)", COMMENT.sub("", body), re.M):
            drop("ant", f, HOST, "its module loader")
            continue
        put("ant", "MIT", f, body, ["zoo-assert.js", "ant-spec.js"])


ALL = dict(libjs=libjs, brimstone=brimstone, njs=njs, chakracore=chakracore, yantra=yantra, lebjs=lebjs,
           primjs=primjs, echojs=echojs, ant=ant)

for name in ONLY or ALL:
    out = os.path.join(RAW, name)
    if os.path.isdir(out):
        import shutil
        shutil.rmtree(out)
    ALL[name](os.path.join(SRC, name))
    why = {}
    for k, v in excluded.items():
        if k.startswith(name + "/"):
            why[v["reason"]] = why.get(v["reason"], 0) + 1
    print(name, "kept", count.get(name, 0), "left out", why)

path = os.path.join(RAW, "..", "zoo-excluded.json")
old = json.load(open(path)) if os.path.exists(path) else {}
old = {k: v for k, v in old.items() if k.split("/")[0] not in (ONLY or ALL)}
json.dump({**old, **excluded}, open(path, "w"), indent=0, sort_keys=True)
