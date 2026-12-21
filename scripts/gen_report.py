#!/usr/bin/env python3
"""gen_report.py — aggregate results/raw/* and build the static site in report/.

HTML, CSS and client code live in report_site.py and site/.

Inputs (produced on the measurement hosts, collected by collect.sh):
  results/raw/<id>.<suite>.json          test262-harness JSON reporter output
  results/raw/<id>.<suite>.all.txt       manifest of runnable tests
  results/raw/<id>.test262.failures.txt  ekuma jstest failure list (path\\treason)
  results/raw/<id>.test262.log           ekuma go test output (totals)
  results/raw/<id>.scripts.log           ekuma go test -v output (per-script PASS/FAIL)
  results/raw/test262-desc.json          {test-path: description} manifest (optional)
  results/summary/                       all verdicts, used when there is no results/raw
  results/test262-revision.txt           pinned suite revision
  results/raw/<id>.<suite>.retry.json    timeouts measured again, alone (optional)
  results/excluded.<suite>.json          tests left out, with the reason for each
  suite-src/enginetests/tests/**.js      curated corpus (front-matter + body)
  suite-src/scripts/**.js                ekuma pathological scripts
"""
import json
import os
import re
import shutil

import yaml

import dump_t262_meta
import report_site
import summary

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
RAW = os.path.join(ROOT, "results", "raw")
OUT = os.path.join(ROOT, "report")
SRC = os.path.join(ROOT, "suite-src")
T262 = os.path.join(SRC, "test262")     # copied by collect.sh; else fetch_test262.sh's checkout
if not os.path.isdir(T262):
    T262 = os.path.join(os.path.expanduser(os.environ.get("JSE", "~/develop/jsengines")), "test262")

SUITES = ["test262", "scripts", "enginetests"]
CORPUS_SUITES = ["enginetests", "scripts"]
CODE_CAP = 12000  # bytes of test source embedded per corpus test


def load_engines():
    with open(os.path.join(ROOT, "engines.yaml")) as f:
        return yaml.safe_load(f)


def norm_path(suite, rec):
    """Normalize a test record to a suite-relative key."""
    f = rec.get("file") or ""
    rel = rec.get("relative") or ""
    if suite == "test262":
        if rel:
            return "test/" + rel.lstrip("/")
        m = re.search(r"/test262/test/(.+)$", f)
        if m:
            return "test/" + m.group(1)
        m = re.search(r"(^|/)test/(.+)$", f)
        if m:
            return "test/" + m.group(2)
    elif suite == "enginetests":
        m = re.search(r"enginetests/tests/(.+)$", f)
        if m:
            return m.group(1)
        if rel and "enginetests/tests/" in rel:
            return rel.split("enginetests/tests/", 1)[1]
    else:
        m = re.search(r"/testdata/scripts/(.+)$", f)
        if m:
            return m.group(1)
        if rel and not rel.startswith("test/"):
            return rel
    return f


# What agents/runtime-lib.js throws when an engine's shell has no way to
# provide a $262 hook. That says nothing about the language.
UNMEASURABLE = re.compile(r"\$262\.[\w.]+ is not supported by this engine")


MSG_CAP = 700
# eshost runs a test from /tmp/<random>/f-<n>.js with the harness prepended:
# neither that name nor its line numbers mean anything to a reader.
TMP_TEST = re.compile(r"(?:file://)?/tmp/[A-Za-z0-9]{8,}/f-\d[^\s:)'\"]*(?::\d+)*")
TMP_FILE = re.compile(r"(?:file://)?/tmp/[A-Za-z0-9]{8,}/")
GRAAL_POS = re.compile(r"\bf-\d+-\d+-\w+\.\w+\.js:\d+:\d+ ")     # GraalJS prints the bare name
LINE_NO = re.compile(r" \(line \d+\)(?=\s|$)| at line \d+ col \d+:?")     # Duktape, V7
HOST_PATH = re.compile(r"(?:file://)?/home/\w+/(?:develop/jsengines/)?")


def clean_msg(m):
    """An engine's error message as shown on the site."""
    m = HOST_PATH.sub("", TMP_FILE.sub("", TMP_TEST.sub("test.js", m)))
    m = re.sub(r"/tmp/[A-Za-z0-9]*$", "test.js", LINE_NO.sub("", GRAAL_POS.sub("", m)))     # cut off
    m = m.strip().removeprefix("Expected no error, got ")
    return m if len(m) <= MSG_CAP else m[:MSG_CAP].rstrip() + " …"


def kind_of(message, raw=None):
    m = message or ""
    if "timed out" in m.lower() or "deadline" in m.lower():
        return "timeout"
    if raw and raw.get("timeout"):
        return "timeout"
    if "Test262Error" in m or "assert" in m.lower():
        return "assert"
    if raw and raw.get("error"):
        name = (raw["error"] or {}).get("name", "")
        if name == "Test262Error":
            return "assert"
    return "error"


RANK = {"pass": 0, "unmeasurable": 1, "fail": 2}


def load_harness(engine, suite, name=None):
    """Return {path: (status, kind, message)} for a test262-harness JSON file."""
    out = {}
    jpath = os.path.join(RAW, f"{engine}.{suite}.json" if not name else name)
    if not os.path.exists(jpath):
        return out
    try:
        with open(jpath) as f:
            data = json.load(f)
    except Exception:
        # In-progress run: the harness streams a JSON array that is not yet
        # closed. Decode each top-level {...} record incrementally instead of
        # regex (which is quadratic on multi-MB partial files).
        data = []
        try:
            txt = open(jpath, errors="replace").read()
            dec = json.JSONDecoder()
            i = txt.find("[")
            if i < 0:
                return out
            i += 1
            n = len(txt)
            while i < n:
                while i < n and txt[i] in " \t\r\n,":
                    i += 1
                if i >= n or txt[i] == "]":
                    break
                if txt[i] != "{":
                    i += 1
                    continue
                try:
                    obj, j = dec.raw_decode(txt, i)
                except Exception:
                    break  # truncated record at EOF; keep what we have
                data.append(obj)
                i = j
        except Exception:
            return out
    for rec in data if isinstance(data, list) else []:
        p = norm_path(suite, rec)
        res = rec.get("result") or {}
        ok = bool(res.get("pass"))
        msg = res.get("message") or ""
        raw = rec.get("rawResult") or res.get("rawResult") or {}
        st, kind = ("pass", "") if ok else ("fail", kind_of(msg, raw))
        if not ok and UNMEASURABLE.search(msg):
            st, kind = "unmeasurable", ""
        # test262-harness runs most files twice (sloppy + strict variants).
        # A file passes only if every variant passes: fail dominates.
        prev = out.get(p)
        if prev is None or RANK[st] > RANK[prev[0]]:
            out[p] = (st, kind, clean_msg(msg))
    return out


def load_all_manifest(engine, suite):
    p = os.path.join(RAW, f"{engine}.{suite}.all.txt")
    if not os.path.exists(p):
        return []
    return [l.strip() for l in open(p) if l.strip()]


def load_ekuma_test262(engine):
    out = {}
    log = os.path.join(RAW, f"{engine}.test262.log")
    # Guard against counting unrun tests as passes: require evidence the
    # go test actually completed (summary line or package result).
    if os.path.exists(log):
        txt = open(log, errors="replace").read()
        if not re.search(r"test262: \d+ of \d+ tests pass|^(ok|FAIL)\s", txt, re.M):
            return out
    else:
        return out
    fails = {}
    fpath = os.path.join(RAW, f"{engine}.test262.failures.txt")
    if os.path.exists(fpath):
        for line in open(fpath):
            line = line.rstrip("\n")
            if not line:
                continue
            path, _, reason = line.partition("\t")
            fails[path.strip()] = reason.strip()
    # Manifests written before the sed fix in run_engine.sh lost everything up
    # to the *last* /test/ — which only hits RegExp.prototype.test.
    manifest = [p if p.count("/") > 1 else
                p.replace("test/", "test/built-ins/RegExp/prototype/test/", 1)
                for p in load_all_manifest(engine, "test262")]
    for p in manifest:
        if p in fails:
            r = fails[p]
            kind = "timeout" if ("deadline" in r or "timed out" in r) else \
                   "parse" if "SyntaxError" in r else "error"
            out[p] = ("fail", kind, clean_msg(r))
        else:
            out[p] = ("pass", "", "")
    # failures not in manifest (shouldn't happen) still recorded
    for p, r in fails.items():
        if p not in out:
            out[p] = ("fail", "error", clean_msg(r))
    return out


def load_ekuma_scripts(engine):
    out = {}
    log = os.path.join(RAW, f"{engine}.scripts.log")
    if not os.path.exists(log):
        return out
    txt = open(log, errors="replace").read()
    status_map = {"pass": "pass", "fail": "fail", "skip": "skip"}
    for m in re.finditer(r"^\s*--- (PASS|FAIL|SKIP): TestScripts/(\S+)", txt, re.M):
        status, path = status_map.get(m.group(1).lower(), "fail"), m.group(2)
        out[path] = (status, "" if status == "pass" else "error", "")
    manifest = load_all_manifest(engine, "scripts")
    for p in manifest:
        # manifest may carry a testdata/scripts/ prefix depending on runner version
        key = p.split("testdata/scripts/", 1)[-1]
        out.setdefault(key, ("missing", "", ""))
    return out


def load_ekuma_enginetests(engine):
    """ekuma jstest TestTest262 pointed at enginetests (EKUMA_TEST262=
    enginetests, -test262.dir=tests, per-source -test262.filter batches).
    A source's results count only once its .failures.txt exists (written at
    the end of that go test invocation); sources still running are skipped
    so a partial run never masquerades as all-pass."""
    out = {}
    log = os.path.join(RAW, f"{engine}.enginetests.log")
    if not os.path.exists(log):
        return out
    txt = open(log, errors="replace").read()
    if "test262 suite" not in txt:
        return out
    # collect failures per upstream source; a source's results count only
    # once its .failures.txt exists (written at the end of that go test
    # invocation). Chunked runs (v8cN) are folded back to their source by
    # the runner before this point; stray chunk files are ignored here.
    fails_by_src = {}
    done_srcs = set()
    for fn in os.listdir(RAW):
        if not (fn.startswith(f"{engine}.enginetests.")
                and fn.endswith(".failures.txt")):
            continue
        src = fn[len(f"{engine}.enginetests."):-len(".failures.txt")]
        if re.match(r"v8c\d+$", src):
            # chunked v8 run: only the merged v8.failures.txt counts;
            # stray chunk reports must not leak partial results
            continue
        done_srcs.add(src)
        d = {}
        for line in open(os.path.join(RAW, fn), errors="replace"):
            line = line.rstrip("\n")
            if not line:
                continue
            path, _, reason = line.partition("\t")
            path = path.strip()
            if path.startswith("tests/"):
                path = path[len("tests/"):]
            d[path] = reason.strip()
        fails_by_src[src] = d
    combined_fails = None
    if not done_srcs:
        # non-batched run: the combined report + a finished go test verdict
        # line (ok/FAIL package result) means the whole suite completed
        combined = os.path.join(RAW, f"{engine}.enginetests.failures.txt")
        done = bool(re.search(r"^(ok|FAIL)\s+github\.com", txt, re.M))
        if not (done and os.path.exists(combined)):
            return out  # nothing finished yet — stay empty, not all-pass
        combined_fails = {}
        for line in open(combined, errors="replace"):
            line = line.rstrip("\n")
            if not line:
                continue
            path, _, reason = line.partition("\t")
            path = path.strip()
            if path.startswith("tests/"):
                path = path[len("tests/"):]
            combined_fails[path] = reason.strip()
    manifest = load_all_manifest(engine, "enginetests")
    extra = {}
    for p in manifest:
        key = p.split("tests/", 1)[-1] if p.startswith("tests/") else p
        src = key.split("/", 1)[0]
        fails = fails_by_src.get(src, combined_fails)
        if fails is None:
            continue  # this source's batch has not finished yet
        if key in fails:
            r = fails[key]
            kind = ("timeout" if ("deadline" in r or "timed out" in r)
                    else "parse" if "SyntaxError" in r else "error")
            out[key] = ("fail", kind, clean_msg(r))
        else:
            out[key] = ("pass", "", "")
    # failures for paths outside the manifest (shouldn't happen, but keep them)
    seen = set(out)
    for src, d in fails_by_src.items():
        for p, r in d.items():
            if p not in seen:
                out[p] = ("fail", "error", clean_msg(r))
                seen.add(p)
    if combined_fails:
        for p, r in combined_fails.items():
            if p not in seen:
                out[p] = ("fail", "error", clean_msg(r))
                seen.add(p)
    return out


def engine_results(engine_id, runner, suites=SUITES):
    """Return {suite: {path:(status,kind,msg)}} for one engine."""
    res = {}
    for suite in suites:
        if runner == "jstest":
            res[suite] = (load_ekuma_test262(engine_id) if suite == "test262"
                          else load_ekuma_scripts(engine_id)
                          if suite == "scripts"
                          else load_ekuma_enginetests(engine_id))
        else:
            res[suite] = load_harness(engine_id, suite)
            # Timeouts of a crowded machine, measured again with room to spare.
            again = load_harness(engine_id, suite, f"{engine_id}.{suite}.retry.json")
            for p, r in again.items():
                if res[suite].get(p, ("",) * 3)[1] == "timeout":
                    res[suite][p] = r
    return res


def load_excluded():
    """{suite: {path: {reason, detail}}} as written by curate_enginetests.py."""
    out = {}
    for s in CORPUS_SUITES:
        p = os.path.join(ROOT, "results", f"excluded.{s}.json")
        out[s] = json.load(open(p)) if os.path.exists(p) else {}
    return out


# ---------------------------------------------------------------- consensus --
# The last filter needs everyone's results. A regression test is dropped when
# no engine outside its own family passes it: it then documents one engine's
# behaviour (message texts, limits, output formats), not the language.

NO_AGREEMENT = "No engine outside its own project passes it"
APPROX = "Exact digits of results ECMAScript leaves approximate"
FAMILY = {"llrt": "quickjs", "beastjs": "quickjs", "quickjs": "quickjs",
          "quickjsorig": "quickjs", "node": "v8"}
ORIGIN = {"v8": "v8", "v7": "v7", "quickjs": "quickjs",
          "spidermonkey-jit": "spidermonkey"}
MATH_RE = re.compile(r"\bMath\.(?:a?(?:sin|cos|tan)h?|atan2|exp(?:m1)?|log(?:1p|2|10)?|pow|cbrt|hypot)\b")
DIGITS_RE = re.compile(r"(?:expected|got) <?(-?\d\.\d{8,}(?:e-?\d+)?)>?,? (?:found|expected) <?(-?\d\.\d{8,}(?:e-?\d+)?)")


def consensus(data, corpus_meta):
    """{key: reason} for enginetests that only their own project agrees with."""
    out = {}
    for k, m in corpus_meta.items():
        suite, _, p = k.partition(":")
        if suite != "enginetests":
            continue
        own = ORIGIN.get(m["src"], m["src"])
        res = [(FAMILY.get(i, i), d[suite].get(p)) for i, d in data.items()]
        others = [r for fam, r in res if r and fam != own]
        if len(others) >= 8 and not any(r[0] == "pass" for r in others):
            out[k] = NO_AGREEMENT
            continue
        if MATH_RE.search(m["c"]):
            for _fam, r in res:
                d = DIGITS_RE.search(r[2]) if r and r[0] == "fail" else None
                if d:
                    a, b = float(d.group(1)), float(d.group(2))
                    if a != b and abs(a - b) <= 1e-12 * max(abs(a), abs(b)):
                        out[k] = APPROX
                        break
    return out


def suite_coverage(engine, suite, tests):
    """Fraction of manifest entries that produced a result (0..1)."""
    man = load_all_manifest(engine, suite)
    if not man:
        return None
    done = len(tests)
    return min(1.0, done / max(len(man), 1))


# --- single-char engine-result encoding for embedded datasets -------------
# P pass · A assertion-fail · T timeout · E error · X parse/syntax ·
# C crash · M missing · s skip · . no result
# U the engine's shell lacks a hook the test needs
ECHARS = {"U": "unmeasurable", "P": "pass", "A": "assert", "T": "timeout", "E": "error",
          "X": "parse", "C": "crash", "M": "missing", "s": "skip", ".": "none"}


def echar(st, kind):
    if st == "pass":
        return "P"
    if st == "unmeasurable":
        return "U"
    if st == "skip":
        return "s"
    if st == "missing":
        return "M"
    if st != "fail":
        return "."
    return {"assert": "A", "timeout": "T", "error": "E", "parse": "X",
            "crash": "C"}.get(kind, "E")


# ------------------------------------------------------- corpus metadata ---

FM_RE = re.compile(r"/\*---(.*?)---\*/", re.S)
DESC_LINE_RE = re.compile(r"^description:\s*(.+?)\s*$", re.M)
INFO_LINE_RE = re.compile(r"^info:\s*(.+?)\s*$", re.M)
HINT_SKIP_RE = re.compile(
    r"copyright|license|SPDX|@license|all rights reserved|redistribution|"
    r"warranty|http://|https://|^\s*//\s*\||^\s*//\s*@|^\s*//\s*Flags?:|"
    r"^\s*//\s*MODULE|^\s*//\s*jit\||^\s*//\s*no-|^\s*//\s*cat |"
    r"^\s*\*|^\s*$", re.I)


def parse_front_matter(text):
    """Return (description, info, body_without_frontmatter)."""
    m = FM_RE.search(text)
    if not m:
        return "", "", text
    fm, body = m.group(1), text[m.end():]
    d = DESC_LINE_RE.search(fm)
    i = INFO_LINE_RE.search(fm)
    return (d.group(1).strip() if d else "",
            i.group(1).strip() if i else "", body)


def hint_of(body):
    """First meaningful comment line — a one-line 'what this tests' hint."""
    for line in body.split("\n")[:60]:
        s = line.strip()
        if not s:
            continue
        if s.startswith("//"):
            t = s[2:].strip()
        elif s.startswith("/*"):
            t = s[2:].strip().rstrip("*/").strip()
        elif s.startswith("*"):
            t = s.lstrip("*").strip()
        else:
            break  # reached code
        if len(t) >= 12 and not HINT_SKIP_RE.search(t):
            return t[:160]
    return ""


TRAILER_RE = re.compile(r"\n;__ce\.end\(undefined(?:, \$DONE)?\);\n\Z")
EXPECT_RE = re.compile(r'\n;__ce\.end\(("(?:\\.|[^"\\])*")(?:, \$DONE)?\);\n\Z')
INFO_KV_RE = re.compile(r"(\w+)=([^\s]+)")


def load_corpus_meta():
    """{key: {d,h,c,src,srcn,lic,rev}} for enginetests + scripts sources."""
    meta = {}
    roots = {
        "enginetests": os.path.join(SRC, "enginetests", "tests"),
        "scripts": os.path.join(SRC, "scripts"),
    }
    for suite, root in roots.items():
        if not os.path.isdir(root):
            continue
        for dirpath, _dirs, files in os.walk(root):
            for fn in files:
                if not fn.endswith(".js") or "_FIXTURE" in fn:
                    continue
                full = os.path.join(dirpath, fn)
                rel = os.path.relpath(full, root).replace(os.sep, "/")
                try:
                    text = open(full, encoding="utf-8",
                                errors="surrogateescape").read()
                except OSError:
                    continue
                desc, info, body = parse_front_matter(text)
                # __ce.end() is the harness's closing call, not upstream's.
                # With an argument it carries the output the test must print.
                code = TRAILER_RE.sub("\n", body)
                code = EXPECT_RE.sub(lambda m: "\n// The test must print: " + m.group(1) + "\n", code)
                if len(code) > CODE_CAP:
                    code = code[:CODE_CAP] + "\n/* … truncated … */"
                src = rel.split("/", 1)[0] if suite == "enginetests" else "ekuma"
                kv = dict(INFO_KV_RE.findall(info)) if info else {}
                meta[f"{suite}:{rel}"] = {
                    "d": desc, "h": hint_of(body), "c": code, "src": src,
                    "srcn": kv.get("source", ""), "lic": kv.get("license", ""),
                    "rev": kv.get("rev", ""),
                }
    return meta


# ------------------------------------------------------------- categories --
# The corpus is grouped by *aspect under test* rather than by suite or
# upstream repo. First matching rule wins; order is roughly most-specific
# to least-specific.

CATEGORIES = [
    ("intl-time", "Intl, Date & time",
     "Intl.* constructors, Date, time zones and calendars."),
    ("regexp", "RegExp",
     "Regular-expression parsing, matching semantics and engine limits."),
    ("async", "Async & concurrency",
     "Promises, async functions, generators, Atomics, SharedArrayBuffer."),
    ("modules", "Modules",
     "import/export syntax, module namespaces, linking, evaluation order."),
    ("metaprog", "Proxies & property semantics",
     "Proxy/Reflect traps, property descriptors, prototypes, accessors."),
    ("memory", "Resource pressure",
     "Deep recursion, huge inputs, GC and stack stress."),
    ("syntax", "Syntax & early errors",
     "Grammar corner cases, directives, escapes, parse-time errors."),
    ("builtins", "Built-in objects",
     "Array/String/JSON/Math/TypedArray/Object method conformance."),
    ("semantics", "Core semantics",
     "Coercion, equality, operators, scoping, destructuring, evaluation."),
    ("misc", "Misc regression",
     "Engine-specific regressions that fit no single aspect above."),
]
CAT_SLUG = {cid: re.sub(r"[^a-z0-9]+", "-", cid) for cid, _n, _d in CATEGORIES}

CAT_RULES = [
    ("intl-time", r"intl|locale|collator|datetimeformat|numberformat|"
                 r"pluralrules|segmenter|relativetimeformat|temporal|"
                 r"timezone|\bdate\b|calendar"),
    ("regexp", r"regexp|regex"),
    ("async", r"\basync\b|\bawait\b|promise|generator|\byield\b|atomics|"
              r"sharedarraybuffer|asynciterator|asyncgenerator|"
              r"finalizationregistry|weakref"),
    ("modules", r"\bmodule\b|\bimport\b|\bexport\b|namespace-object|"
                r"dynamic-import|import-assert|import-attrib"),
    ("metaprog", r"\bproxy\b|\breflect\b|definepropert|getownproperty|"
                 r"__proto__|\bgetter\b|\bsetter\b|descriptor|propertyis|"
                 r"toprimitive|hasownproperty|internalslot|internal-slot|"
                 r"species"),
    ("memory", r"stack-?overflow|recursion|recursive|deep-|deeply|huge|"
               r"\boom\b|outofmemory|gc-|garbage|stress-|long-string|"
               r"large-|exponential|quadratic|many-"),
    ("syntax", r"\bsyntax\b|\bparse[rs]?\b|early-?error|\bstrict\b|"
               r"\bsloppy\b|directive|unicode-?escape|comment|hashbang|"
               r"numeric-?separator|private-|optional-?chain|\basi\b|"
               r"tokeniz"),
    ("builtins", r"\barray\b|\bstring\b|\bjson\b|\bmath\b|\bnumber\b|"
                 r"\bboolean\b|\bsymbol\b|\bmap\b|\bset\b|weakmap|weakset|"
                 r"typedarray|typed-array|dataview|arraybuffer|\berror\b|"
                 r"typeerror|rangeerror|syntaxerror|\beval\b|\bfunction\b|"
                 r"\bobject\b|iterator|iterable|aggregateerror|\bbigint\b|"
                 r"wellknown|enum-|valueof|tostring|constructor"),
    ("semantics", r"coerc|equality|comparison|relational|typeof|"
                 r"\barguments\b|closure|scope|lexical|destructuring|spread|"
                 r"template|this-|assignment|operator|bitwise|shift|nullish|"
                 r"optional|\bvoid\b|delete-operator|for-of|for-in|label|"
                 r"break-|continue|switch|try-|catch|throw|unary|binary|"
                 r"call-|apply|bind|new-target|super-|derived|class-|"
                 r"extends|instanceof"),
]
CAT_RES = [(cid, re.compile(pat, re.I)) for cid, pat in CAT_RULES]


def categorize(suite, path, desc, hint):
    """Classify a corpus test into one of CATEGORIES by aspect under test."""
    hay = f"{path} {desc} {hint}".lower()
    for cid, rx in CAT_RES:
        if rx.search(hay):
            return cid
    return "misc"


def load_t262_desc():
    p = os.path.join(RAW, "test262-desc.json")
    if not os.path.exists(p):
        return dump_t262_meta.descriptions(os.path.join(T262, "test"))
    try:
        return json.load(open(p))
    except Exception:
        return {}


# ------------------------------------------------------------- attribution --

LIC_FILES = {
    "v8-mjsunit": "v8-LICENSE.md",
    "spidermonkey-mozjs-45.0.2": "sm-LICENSE",
    "spidermonkey-jit-test": "mozjs-LICENSE",
    "jerryscript": "jerry-LICENSE",
    "duktape": "duktape-LICENSE.txt",
    "nova": "nova-LICENSE.md",
    "rhino-jstests": "rhino-LICENSE.txt",
    "quickjs-ng": "quickjs-LICENSE",
    "v7": "v7-LICENSE",
    "graaljs": "graaljs-LICENSE",
    "go-quickjs": "goquickjs-LICENSE",
    "lumen": "lumen-LICENSE",
    "ekuma": "ekuma-LICENSE",
    "gpl": "GPL-2.0.txt",
    "": "ekuma-LICENSE",
}


def corpus_sources(corpus_meta):
    """[(upstream suite, license, revision, test count, license file)]."""
    agg = {}
    for k, m in corpus_meta.items():
        suite = k.split(":", 1)[0]
        srcn = m.get("srcn") or ("ekuma testdata/scripts" if suite == "scripts"
                                 else m.get("src", "?"))
        lic = m.get("lic") or ("BSD-0-Clause" if suite == "scripts" else "?")
        key = (srcn, lic, m.get("rev") or "")
        agg[key] = agg.get(key, 0) + 1
    return [(srcn, lic, rev, n, LIC_FILES["gpl"] if lic == "GPL-2.0-or-later"
             else LIC_FILES.get(srcn) or LIC_FILES[""])
            for (srcn, lic, rev), n in sorted(agg.items(), key=lambda x: -x[1])]


def main():
    engines = load_engines()
    ready = [e for e in engines if e.get("status") == "ready"]

    raw = os.path.isdir(RAW)    # else a fresh clone: results/summary/ has the verdicts
    data = {}   # eid -> {suite: {path:(st,kind,msg)}}
    for e in ready:
        data[e["id"]] = (engine_results(e["id"], e.get("runner", "harness")) if raw
                         else {s: summary.read(e["id"], s) for s in SUITES})
        for s, d in data[e["id"]].items():      # ties on the site break by this order
            data[e["id"]][s] = dict(sorted(d.items()))
    # A newly registered engine joins the site once it has results.
    for e in [e for e in ready if not any(data[e["id"]].values())]:
        print(f"  {e['id']}: no results yet, left out")
        ready.remove(e)
        del data[e["id"]]

    # ---- which corpus tests count ------------------------------------------
    corpus_meta = load_corpus_meta()
    excluded = load_excluded()
    for suite in CORPUS_SUITES:     # old raw results may hold tests excluded since
        for p in excluded[suite]:
            for i in data:
                data[i][suite].pop(p, None)
    if raw:
        summary.write(data, SUITES)
    for k, why in consensus(data, corpus_meta).items():
        excluded["enginetests"][k.partition(":")[2]] = {"reason": why, "detail": ""}
    for suite in CORPUS_SUITES:
        for p in excluded[suite]:
            corpus_meta.pop(f"{suite}:{p}", None)
            for i in data:
                data[i][suite].pop(p, None)

    # Best test262 score first. Every table, strip and verdict string in the
    # site uses this one order.
    def rate(e):
        v = [x[0] for x in data[e["id"]]["test262"].values()]
        n = v.count("pass") + v.count("fail")
        return v.count("pass") / n if n else -1
    ready.sort(key=rate, reverse=True)
    eids = [e["id"] for e in ready]

    rev = ""
    rp = os.path.join(ROOT, "results", "test262-revision.txt")
    if os.path.exists(rp):
        rev = open(rp).read().strip()[:12]

    def verdicts(suite, p):
        return "".join(echar(*data[i][suite][p][:2]) if p in data[i][suite]
                       else "." for i in eids)

    # ---- corpus: every enginetests + scripts test ------------------------
    keys = set(corpus_meta)     # includes tests no engine has run yet
    for suite in CORPUS_SUITES:
        for i in eids:
            keys.update(f"{suite}:{p}" for p in data[i][suite])
    corpus, code = [], {}
    for k in sorted(keys):
        suite, _, p = k.partition(":")
        m = corpus_meta.get(k, {})
        src = m.get("src", "?")
        corpus.append({
            "k": k, "suite": suite, "p": p, "src": src,
            "srcn": m.get("srcn") or ("ekuma" if suite == "scripts" else src),
            "lic": m.get("lic") or ("BSD-0-Clause" if suite == "scripts" else ""),
            "cat": categorize(suite, p, m.get("d", ""), m.get("h", "")),
            "d": m.get("d", ""), "h": m.get("h", ""), "e": verdicts(suite, p)})
        code[k] = m.get("c") or ""

    # ---- test262: every test ---------------------------------------------
    desc = load_t262_desc()
    t262 = [{"p": p, "d": desc.get(p, ""), "e": verdicts("test262", p),
             "cat": categorize("test262", p, desc.get(p, ""), "")}
            for p in sorted({p for i in eids for p in data[i]["test262"]})]

    for r in t262:
        try:
            with open(os.path.join(T262, r["p"]), encoding="utf-8",
                      errors="replace") as f:
                t = f.read()
        except OSError:
            continue
        code["test262:" + r["p"]] = t if len(t) <= CODE_CAP else t[:CODE_CAP] + "\n/* … truncated … */"

    lic_src = os.path.join(ROOT, "enginetests", "licenses")
    lic_dst = os.path.join(OUT, "licenses")
    if os.path.isdir(lic_src):
        os.makedirs(lic_dst, exist_ok=True)
        for fn in os.listdir(lic_src):
            shutil.copy2(os.path.join(lic_src, fn), os.path.join(lic_dst, fn))

    t262_lic = os.path.join(T262, "LICENSE")
    if os.path.exists(t262_lic):
        os.makedirs(lic_dst, exist_ok=True)
        shutil.copy2(t262_lic, os.path.join(lic_dst, "test262-LICENSE"))

    report_site.Site(
        OUT, ready, [e for e in engines if e.get("status") == "deferred"],
        data, corpus, t262, code, rev, CATEGORIES, CAT_SLUG,
        corpus_sources(corpus_meta), excluded).build()

    print(f"wrote {OUT}")
    for i in eids:
        line = []
        for s in SUITES:
            v = [x[0] for x in data[i][s].values()]
            cov = suite_coverage(i, s, v)
            u = v.count("unmeasurable")
            line.append(f"{s} {v.count('pass')}/{len(v) - u}" + (f" +{u}U" if u else "") +
                        (f" (cov {cov:.0%})" if cov is not None and cov < .999 else ""))
        print(f"  {i:14s} " + "  ".join(line))
    for s in CORPUS_SUITES:
        print(f"  excluded from {s}: {len(excluded[s])}")
    print(f"  corpus {len(corpus)} tests, test262 {len(t262)} tests")


if __name__ == "__main__":
    main()
