#!/usr/bin/env python3
"""harvest_strings.py — tests whose JavaScript stands as strings in another language's code.

  harvest_strings.py <checkouts dir> <out dir> [source ...]

For the projects of javascript-zoo that test this way. Reads their test code without
running it and writes what harvest_embedded.js takes, <out>/<source>.jsonl:
one line per evaluated script, {rt, test, file, src, out|err}. Lines with the same rt
and test were evaluated one after another in the same engine.

It reads the common shapes only (a literal goes in, the result is compared with a
literal). A test function with anything else that evaluates scripts is left out as a
whole. What is recorded is the expectation of the project, right or wrong:
harvest_embedded.js keeps a case when two engines of other projects agree with it.
"""
import json
import os
import re
import sys
import textwrap

SRC, OUT = sys.argv[1], sys.argv[2]
ONLY = sys.argv[3:]


def files(root, end):
    for dp, dirs, names in os.walk(root):
        dirs.sort()
        for f in sorted(names):
            if f.endswith(end):
                p = os.path.join(dp, f)
                yield os.path.relpath(p, root), open(p, encoding="utf-8-sig", errors="surrogateescape").read().replace("\r\n", "\n")


ESC = {"n": "\n", "t": "\t", "r": "\r", "b": "\b", "f": "\f", "v": "\v", "0": "\0", "a": "\a", "e": "\x1b"}


def unescape(s):
    def one(m):
        x = m.group(1)
        if x[0] in "xuU" and len(x) > 1:
            return chr(int(x[1:].strip("{}"), 16))
        if x == "\n":
            return ""
        return ESC.get(x, x)
    s = re.sub(r"\\(x[0-9a-fA-F]{2}|u\{[0-9a-fA-F]+\}|u[0-9a-fA-F]{4}|U[0-9a-fA-F]{8}|.|\n)", one, s, flags=re.S)
    return s.encode("utf-16", "surrogatepass").decode("utf-16", "replace") if re.search("[\ud800-\udfff]", s) else s


def number(text):
    """The number as JavaScript prints it, or None."""
    t = text.replace("_", "")
    try:
        v = int(t, 0) if re.fullmatch(r"-?(?:0[xob][\da-fA-F]+|\d+)", t) and not re.fullmatch(r"-?0\d+", t) else float(t)
    except ValueError:
        return None
    if isinstance(v, int) and abs(v) < 2 ** 53:
        return str(v)
    v = float(v)
    if v != v:
        return "NaN"
    if v in (float("inf"), float("-inf")):
        return "Infinity" if v > 0 else "-Infinity"
    if v == int(v) and abs(v) < 1e21:
        return str(int(v)) if abs(v) < 2 ** 53 else None
    r = repr(v)
    m = re.fullmatch(r"(-?[\d.]+)e([+-])0*(\d+)", r)
    if m:
        if m.group(2) == "-" and int(m.group(3)) <= 6:
            return format(v, "f").rstrip("0") if len(m.group(1)) < 4 else None
        return f"{m.group(1)}e{m.group(2)}{m.group(3)}"
    return r


class Recorder:
    def __init__(self, name):
        self.name, self.lines, self.n, self.seen = name, [], {}, set()

    def case(self, test, file, evals):
        """evals: [(source, out or None, err or None)]"""
        while evals and evals[-1][1] is None and evals[-1][2] is None:
            evals = evals[:-1]
        if not evals or any(not e[0].strip() for e in evals):
            return
        key = json.dumps([e[0] for e in evals])
        if key in self.seen:
            return
        self.seen.add(key)
        # At most 15 to a file, so that one wrong answer does not hide the others.
        part = 1
        while self.n.get(test if part == 1 else f"{test}_{part}", -1) >= 14:
            part += 1
        test = test if part == 1 else f"{test}_{part}"
        rt = self.n[test] = self.n.get(test, -1) + 1
        for src, out, err in evals:
            r = {"rt": rt, "test": test, "file": file, "src": src}
            r.update({"err": err} if err is not None else {"out": "undefined" if out is None else out})
            self.lines.append(json.dumps(r))

    def save(self):
        with open(os.path.join(OUT, self.name + ".jsonl"), "w") as f:
            f.write("\n".join(self.lines) + "\n")
        print(self.name, "cases", sum(n + 1 for n in self.n.values()), "in", len(self.n), "tests")


def slug(s):
    return re.sub(r"\W+", "_", s).strip("_")[:60] or "test"


# ------------------------------------------------------------------ njs (C)
def njs(root, r):
    s = open(os.path.join(root, "src/test/njs_unit_test.c"), encoding="utf-8", errors="surrogateescape").read()
    s = s[s.index("njs_unit_test_t  njs_test[]"):]
    s = s[:s.index("\n};")]
    s = re.sub(r"^#if 0.*?^#endif", "", s, flags=re.S | re.M)
    lit = r'(?:"(?:\\.|[^"\\\n])*"\s*)+'
    group, n = "start", 0
    for m in re.finditer(rf"/\*(.*?)\*/|\{{\s*njs_str\(({lit})\),\s*njs_str\(({lit})\)\s*\}}", s, re.S):
        if m.group(1) is not None:
            if n >= 8 or group == "start":
                group, n = slug(m.group(1).split("\n")[0]), 0
            continue
        n += 1

        def text(x):
            b = b""
            for part in re.findall(r'"((?:\\.|[^"\\\n])*)"', x):
                b += re.sub(rb"\\(x[0-9a-fA-F]{1,2}|[0-7]{1,3}|.)", lambda k: bytes([int(k[1][1:], 16)]) if k[1][:1] == b"x"
                            else bytes([int(k[1], 8) & 255]) if k[1][:1].isdigit() else ESC.get(k[1].decode(), k[1].decode()).encode(),
                            part.encode("utf-8", "surrogateescape"), flags=re.S)
            return b.decode("utf-8")
        try:
            src, want = text(m.group(2)), text(m.group(3))
        except UnicodeDecodeError:
            continue
        if re.search(r"\bnjs\b|\bngx\b|\bBuffer\b|\bprocess\b|\brequire\(", src):
            continue
        err = re.match(r"(?:Type|Range|Syntax|Reference|Eval|URI|Aggregate)Error\b", want)
        r.case("unit::" + group, "src/test/njs_unit_test.c", [(src, None if err else want, want if err else None)])


# ----------------------------------------------------------------- otto (Go)
def otto(root, r):
    lit = r'`[^`]*`|"(?:\\.|[^"\\\n])*"'
    val = lambda x: x[1:-1] if x[0] == "`" else unescape(x[1:-1])
    for f, s in files(root, "_test.go"):
        if "/" in f and not f.startswith("underscore"):
            continue
        for m in re.finditer(r"^func (Test\w+)\(t \*testing\.T\) \{\n(.*?)^\}", s, re.S | re.M):
            body = m.group(2)
            calls = list(re.finditer(rf"\btest\(\s*({lit})\s*(?:,\s*({lit}|[-\w.+]+)\s*,?\s*)?\)", body))
            if not calls or re.search(r"\b(?:vm|Otto|tester)\.(?!Run\b)\w+\(|\.Set\(", body):
                continue
            seq, ok = [], len(calls) == len(re.findall(r"(?<![\w.])test\(\s*[`\"]", body))
            for c in calls if ok else []:
                src, want = val(c.group(1)), c.group(2)
                raises = re.match(r"\s*raise:\s*", src)
                if raises:
                    if want and want[0] in "`\"":
                        r.case(f"{f[:-8]}::{m.group(1)}", f, [(e[0], None, None) for e in seq if e[1] is None] + [(src[raises.end():], None, val(want))])
                    continue
                out = None
                if want:
                    out = {"naN": "NaN", "infinity": "Infinity", "-infinity": "-Infinity", "true": "true", "false": "false"}.get(want) \
                        or (val(want) if want[0] in "`\"" else number(want))
                    if out is None:
                        continue
                seq.append((src, out, None))
            r.case(f"{f[:-8]}::{m.group(1)}", f, seq)


# ------------------------------------------------------------- ssrlive (Rust)
def ssrlive(root, r):
    lit = r'r(#*)"(?:.*?)"\1|"(?:\\.|[^"\\])*"'

    def val(x):
        m = re.fullmatch(r'r(#*)"(.*)"\1', x, re.S)
        return m.group(2) if m else re.sub(r"\\\n\s*", "", x[1:-1]) and unescape(re.sub(r"\\\n\s*", "", x[1:-1]))
    for f, s in files(os.path.join(root, "tests"), ".rs"):
        for m in re.finditer(r"^(    )?fn (\w+)\(\)[^{]*\{\n(.*?)^\1?\}", s, re.S | re.M):
            body, env = m.group(3), {}
            if re.search(r"evaluate_module|Path::new|set_var|should_panic", body):
                continue
            for v in re.finditer(r"let (\w+)(?:: &str)? = (r(#*)\".*?\"\3|\"(?:\\.|[^\"\\])*\")\s*;", body, re.S):
                env.setdefault(v.group(1), val(v.group(2)))
            if len(re.findall(r"let script\b", body)) > 1:
                env = {}
            results = {}
            for c in re.finditer(r"let (?:mut )?(\w+)\s*=\s*(?:javascript::)?evaluate_script\(\s*&?(r(#*)\".*?\"\3|\"(?:\\.|[^\"\\])*\"|\w+)\s*,", body, re.S):
                a = c.group(2)
                src = env.get(a) if re.fullmatch(r"\w+", a) else val(a)
                if src is None:
                    continue
                e = re.compile(rf"assert_eq!\(\s*{c.group(1)}\s*,\s*(r(#*)\".*?\"\2|\"(?:\\.|[^\"\\])*\")", re.S).search(body, c.end())
                n = re.search(r"evaluate_script\(", body[c.end():])
                if not e or n and n.start() + c.end() < e.start():
                    continue
                want = val(e.group(1)) or ""
                if want.startswith('"'):
                    try:
                        want = json.loads(want)
                    except ValueError:
                        continue
                elif not re.fullmatch(r"-?[\d.]+(?:e[+-]?\d+)?|true|false|NaN|-?Infinity", want):
                    continue
                r.case(f"{f[:-3]}::{m.group(2)}", "tests/" + f, [(src, want, None)])


# ------------------------------------------------------- SandboxJS (TypeScript)
def sandboxjs(root, r):
    lit = r"'(?:\\.|[^'\\\n])*'|\"(?:\\.|[^\"\\\n])*\"|`(?:\\.|[^`\\])*`"
    for f, s in files(os.path.join(root, "test/eval/testCases"), ".data.ts"):
        for m in re.finditer(rf"\bcode:\s*({lit})\s*,\s*evalExpect:\s*({lit}|-?[\d.]+|true|false)\s*,", s):
            if m.group(1)[0] == "`" and "${" in re.sub(r"\\.", "", m.group(1)):
                continue
            src, want = unescape(m.group(1)[1:-1]), m.group(2)
            want = unescape(want[1:-1]) if want[0] in "'\"`" else want if want in ("true", "false") else number(want)
            if want is None or want == "error" or want.startswith("/"):
                continue
            if re.search(r"\breturn\b", src):
                src = "(function () {\n" + src + "\n})()"
            r.case(slug(f[:-8]), "test/eval/testCases/" + f, [(src, want, None)])


# ------------------------------------------------------ js_interpreter (Dart)
DART = r"""r?'''.*?'''|r?\"\"\".*?\"\"\"|r'[^'\n]*'|r"[^"\n]*"|'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*\""""


def dart(x):
    raw = x[0] == "r"
    x = x[raw:]
    q = 3 if x[:3] in ("'''", '"""') else 1
    s = x[q:-q]
    if raw:
        return s
    if re.search(r"(?<!\\)\$[{a-zA-Z_]", s):
        return None
    return unescape(s[1:] if q == 3 and s[:1] == "\n" else s)


def expected(x):
    x = x.strip()
    m = re.fullmatch(r"equals\((.*)\)", x, re.S)
    x = m.group(1).strip() if m else x
    if x in ("isTrue", "true"):
        return "true"
    if x in ("isFalse", "false"):
        return "false"
    if re.fullmatch(DART, x, re.S):
        return dart(x)
    return number(x) if re.fullmatch(r"-?[\d.]+(?:e[+-]?\d+)?", x) else None


def kodjodevf(root, r):
    ev = rf"\binterpreter\.eval\(\s*((?:{DART})(?:\s*(?:{DART}))*|\w+)\s*,?\s*\)"
    to = r"(?:\.(?:toString|toNumber|toBoolean)\(\)|\.primitiveValue)?"
    for f, s in files(os.path.join(root, "test"), "_test.dart"):
        for m in re.finditer(rf"^( *)test\(\s*({DART}),\s*\(\) \{{\n(.*?)^\1\}}\);", s, re.S | re.M):
            body, env, seq, var, ok = m.group(3), {}, [], {}, True
            if re.search(r"evalAsync|JSInterpreter\(|setGlobal|registerFunction|\bfor \(", body):
                continue
            token = re.compile(rf"(?:final|const|var|String)\s+(\w+)\s*=\s*((?:{DART}))\s*;"
                               rf"|expect\(\s*{ev}{to}\s*,\s*((?:equals\()?(?:{DART}|[-\w.]+)\)?)\s*,?\s*\)"
                               rf"|(?:(?:final|var)?\s*(\w+)\s*=\s*)?{ev}"
                               rf"|expect\(\s*(\w+){to}\s*,\s*((?:equals\()?(?:{DART}|[-\w.]+)\)?)\s*,?\s*\)", re.S)

            def text(a):
                if re.fullmatch(r"\w+", a):
                    return env.get(a)
                parts = [dart(p.group(0)) for p in re.finditer(DART, a, re.S)]
                return None if None in parts else "".join(parts)
            used = 0
            for t in token.finditer(body):
                if t.group(1):
                    env[t.group(1)] = dart(t.group(2))
                elif t.group(3) or t.group(6):
                    used += 1
                    src = text(t.group(3) or t.group(6))
                    if src is None:
                        ok = False
                        break
                    if t.group(5):
                        var[t.group(5)] = len(seq)
                    seq.append([src, expected(t.group(4)) if t.group(4) else None, None])
                elif t.group(7) in var:
                    want = expected(t.group(8))
                    if want is not None:
                        seq[var[t.group(7)]][1] = want
            if ok and used == body.count("interpreter.eval"):
                r.case(f"{f[:-10]}::{slug(dart(m.group(2)) or 'test')}", "test/" + f, [tuple(e) for e in seq])


# -------------------------------------------------------------------- Jint (C#)
CS = r'"""+(?!")(?:.*?)"""+|@"(?:""|[^"])*"|"(?:\\.|[^"\\\n])*"'


def cs(x):
    if x[0] == "@":
        return x[2:-1].replace('""', '"')
    if x.startswith('"""'):
        q = len(re.match(r'"+', x).group(0))
        s = x[q:-q]
        if "\n" not in s:
            return s
        rows = s.split("\n")
        pad = rows[-1]
        return "\n".join(row[len(pad):] if row.startswith(pad) else row.lstrip() for row in rows[1:-1])
    return unescape(x[1:-1])


def jint(root, r):
    skip = re.compile(r"\bSetValue\(|new Engine\((?!\))|\bPrepare|Interop|\bJsValue\.From|\bClr\b|\.Invoke\(|\.Call\(|"
                      r"\bfor(?:each)? \(|options\.|\$+\"|Modules\.|\bAdvanced\b|\bAssert\.|\bGetValue\(|\.Throw", re.S)
    prelude = ("function assert(ok) { if (!ok) throw new Error('assert'); }\n"
               "function equal(a, b) { if (JSON.stringify(a) !== JSON.stringify(b)) throw new Error('equal: ' + a + ' and ' + b); }\n")
    values = rf"{CS}|-?\d[\w.]*|true|false|null"
    for f, s in files(os.path.join(root, "Jint.Tests/Runtime"), ".cs"):
        if re.match(r"(?:WebApi|Domain|Debugger|ExtensionMethods|Interop|NodeCompat|TestClasses|Modules|Converters)/", f):
            continue
        short = {}      # Run("...") as the class defines it
        for m in re.finditer(r"private (?:static )?(?:string|bool|double|JsValue) (\w+)\(string (\w+)\)\s*=>\s*(?:new Engine\(\)|_engine)\s*\.Evaluate\(\2\)([^;]*);", s):
            short[m.group(1)] = m.group(3)
        names = "|".join(["Evaluate", "Execute", "RunTest"] + [n for n in short if n != "Evaluate"])
        call = re.compile(rf"(?:\b(\w+)\s*=\s*)?(?:\bnew Engine\(\)\s*\.\s*|\b_?\w*[eE]ngine\s*\.\s*)?(?<!\w)({names})\(\s*({CS}|\w+)\s*\)"
                          rf"((?:\s*\.\s*\w+\(\s*(?:{values}|\w+)?(?:\s*,\s*(?:{CS}|\w+))?\s*\))*)"
                          rf"|\b(?:const string|var|string)\s+(\w+)\s*=\s*({CS})\s*;"
                          rf"|(?m:^\s*)(\w+)(?!\s*\.\s*(?:{names})\b)((?:\s*\.\s*\w+\(\s*(?:{values}|\w+)?(?:\s*,\s*(?:{CS}|\w+))?\s*\))+)\s*;", re.S)
        for m in re.finditer(r"((?:^    \[[^\n]*\n)+)^    public (?:async )?(?:void|Task) (\w+)\(([^)]*)\)\s*\n?\s*(?:\{\n(.*?)^    \}|=>(.*?;)\n)", s, re.S | re.M):
            attrs, name, params, body = m.group(1), m.group(2), m.group(3), m.group(4) or m.group(5)
            if not re.search(r"\[(?:Test|TestCase|Theory|Fact)\b", attrs) or skip.search(body):
                continue
            envs = [{}]
            if params.strip():
                pn = [p.split()[-1] for p in params.split(",")]
                envs = []
                for a in re.finditer(rf"\[TestCase\(((?:\s*(?:{values})\s*,?)+)\)\]", attrs, re.S):
                    vals = [v.group(0) for v in re.finditer(values, a.group(1), re.S)]
                    if len(vals) == len(pn):
                        envs.append({k: cs(v) if v[0] in "\"@" else v for k, v in zip(pn, vals)})

            def want(chain, env):
                k = re.search(rf"\.\s*Should\(\)\s*\.\s*(Be|BeTrue|BeFalse|BeUndefined)\(\s*({values}|\w+)?", chain, re.S)
                if not k:
                    return None
                if k.group(1) != "Be":
                    return {"BeTrue": "true", "BeFalse": "false", "BeUndefined": "undefined"}[k.group(1)]
                v = k.group(2)
                if v is None:
                    return None
                if v[0] in "\"@":
                    return cs(v)
                v = env.get(v, v)
                return v if v in ("true", "false") else number(v) if re.fullmatch(r"-?\d[\w.]*", v) else v if k.group(2) in env else None
            for env in envs:
                env, seq, var, ok, used, promise = dict(env), [], {}, True, 0, False
                for t in call.finditer(body):
                    if t.group(5):
                        env[t.group(5)] = cs(t.group(6))
                        continue
                    if t.group(7):
                        if t.group(7) in var:
                            w = want(t.group(8), env)
                            if w is not None:
                                seq[var[t.group(7)]][1] = w
                        continue
                    used += 1
                    a = t.group(3)
                    src = cs(a) if a[0] in "\"@" else env.get(a)
                    if src is None:
                        ok = False
                        break
                    chain = short.get(t.group(2), "") + (t.group(4) or "")
                    promise = promise or "UnwrapIfPromise" in chain
                    if t.group(2) == "RunTest":
                        seq.append([prelude + src + "\n;'ran'", "ran", None])
                        continue
                    if t.group(1):
                        var[t.group(1)] = len(seq)
                    seq.append([src, want(chain, env), None])
                if not ok or used != len(re.findall(rf"(?<!\w)(?:{names})\(", body)):
                    continue
                if promise:
                    if len(seq) != 1 or seq[0][1] is None:
                        continue
                    seq = [["var settled;\n(0, eval)(" + json.dumps(seq[0][0]) + ").then(function (v) { settled = v; });", None, None],
                           ["String(settled)", seq[0][1], None]]
                r.case(f"{f[:-3].replace('/', '::')}::{name}", "Jint.Tests/Runtime/" + f, [tuple(e) for e in seq])


ALL = {"njs-unit": (njs, "njs"), "otto": (otto, "otto"), "ssrlive": (ssrlive, "ssrlive"), "sandboxjs": (sandboxjs, "sandboxjs"),
       "kodjodevf": (kodjodevf, "kodjodevf"), "jint": (jint, "jint")}
os.makedirs(OUT, exist_ok=True)
for name in ONLY or ALL:
    rec = Recorder(name)
    ALL[name][0](os.path.join(SRC, ALL[name][1]), rec)
    rec.save()
