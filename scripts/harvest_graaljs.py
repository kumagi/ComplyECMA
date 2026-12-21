#!/usr/bin/env python3
"""harvest_graaljs.py — GraalJS's own regression tests (UPL-1.0).

Runs on the host that builds the suite. Reads $JSE/upstream-src/graaljs/js, a
copy of graal-js/src/com.oracle.truffle.js.test/js, and writes
$JSE/enginetests-raw/tests/graaljs/ plus graaljs-excluded.json. The files keep
their copyright headers. What a file asks of the engine is in its `@option`
lines; tests of a switch, of Java interop or of a compatibility mode for
another engine say nothing about ECMAScript.
"""
import json
import os
import re
import shutil

JSE = os.path.expanduser(os.environ.get("JSE", "~/develop/jsengines"))
SRC = os.path.join(JSE, "upstream-src/graaljs/js")
RAW = os.path.join(JSE, "enginetests-raw")
OUT = os.path.join(RAW, "tests/graaljs")
REV = json.load(open(os.path.join(JSE, "upstream-src/embedded/revisions.json")))["graaljs"]

JV = "Java interop"
GR = "GraalJS options and internals"
PROP = "Proposal that is not part of ECMAScript"
HOST = "Host shell or browser behaviour"
HELP = "Helper file, not a test"
APPROX = "Exact digits of results ECMAScript leaves approximate"
MSG = "Engine-specific stack trace or error text"
DIRS = {"interop": JV, "web": HOST, "commonjs": HOST, "decorators": PROP, "shadow-realm": PROP,
        "deprecated": GR, "loadWithNewGlobal": GR}
# Switches that turn on what is not in the language, or turn off what is.
OPTIONS = [
    (GR, r"nashorn-compat|annex-b\s*=\s*false|ecmascript-version\s*=\s*(?:5|6|20(?:1\d|2[0-4]))\b"
         r"|=\s*false\s*$|string-length-limit|use-utc-for-legacy|zone-rules|timezone|locale\s*=|ignore-test|stack-trace-api"),
    (PROP, r"operator-overloading|async-iterator-helpers|async-context|shadow-realm|import-(?:text|bytes)|source-phase"),
    (HOST, r"\bworker\b|\bcrypto\b|\bperformance\b|text-encoding|commonjs|webassembly|\bshell\b"),
    (JV, r"foreign-|direct-byte-buffer"),
]
CODE = [
    (JV, r"\bJava(?:Importer)?\b\s*[.(]|\bjava\.|\bPolyglot\b|\bPackages\b|\bInterop\."),
    (GR, r"\bDebug\.(?!typedArrayDetachBuffer)|\bGraal\b|\bTestV8\.(?!setTimeout)|\bTest262\b|loadWithNewGlobal|\bnashorn:"),
    (PROP, r"\bIterator\.zip|\.(?:chunks|windows)\(|\bimport\s+defer\b|\bimport\.defer\b|ToImmutable\b|dedent|\bAsyncContext\b|allKeyed|\bAsyncIterator\b"),
    (MSG, r"assert\w*\([^;]*\.message\b|['\"]Cannot (?:set|read) prop"),
]
COMMENT = re.compile(r"/\*.*?\*/|(?<![:\\'\"/])//[^\n]*", re.S)


def why_not(rel, text):
    top = rel.split("/")[0]
    if "/" in rel and top in DIRS:
        return DIRS[top], top + "/"
    if rel.endswith(("_disabled.js", "_disabled.mjs")) or "/disabled_" in rel or "/enabled_" in rel:
        return GR, "tests a switch"
    if re.search(r"iterator_(?:chunking|includes|join)|proposal", rel, re.I):
        return PROP, ""
    if rel == "math_asinh_acosh_atanh.js":
        return APPROX, ""
    if "data:text/" in text or rel == "module/import_json_type_mismatch.mjs":
        return HOST, "what the host's module loader accepts"
    if "/fixtures/" in "/" + rel or re.search(r"_common\.js$|^assert\.js$|(?:-direct|_other|import|_imported)\.m?js$", rel):
        return HELP, ""
    for m in re.finditer(r"@option\s+(.*)", text):
        for why, pat in OPTIONS:
            if re.search(pat, m.group(1)):
                return why, m.group(1).strip()
    code = COMMENT.sub("", text)
    for why, pat in CODE:
        m = re.search(pat, code)
        if m:
            return why, m.group(0)
    return None, ""


def main():
    shutil.rmtree(OUT, ignore_errors=True)
    excluded, kept = {}, 0
    for dp, _, files in os.walk(SRC):
        for f in sorted(files):
            if not f.endswith((".js", ".mjs")):
                continue
            full = os.path.join(dp, f)
            rel = os.path.relpath(full, SRC)
            text = open(full, encoding="utf-8", errors="surrogateescape").read()
            out = os.path.splitext(rel)[0] + ".js"
            why, detail = why_not(rel, text)
            if why:
                excluded["graaljs/" + out] = {"reason": why, "detail": detail}
                continue
            os.makedirs(os.path.dirname(os.path.join(OUT, out)), exist_ok=True)
            with open(os.path.join(OUT, out), "w", encoding="utf-8", errors="surrogateescape") as w:
                w.write(f"/*---\ndescription: graaljs {rel}\ninfo: source=graaljs license=UPL-1.0 rev={REV}\n---*/\n" + text)
            kept += 1
    json.dump(excluded, open(os.path.join(RAW, "graaljs-excluded.json"), "w"))
    by = {}
    for v in excluded.values():
        by[v["reason"]] = by.get(v["reason"], 0) + 1
    print("graaljs: kept", kept, "excluded", len(excluded), by)


if __name__ == "__main__":
    main()
