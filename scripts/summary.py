"""summary.py — results/summary/: every verdict of every engine, small enough for git.

  <suite>.tests.txt       the tests, one path per line
  <engine>.<suite>.tsv    path, status, kind, message; only tests that did not pass

gen_report.py writes these files when it reads raw results, and reads them when
there are no raw ones, so the site can be built from a fresh clone. As plain
sorted text they also show in `git diff` what a new engine version changed.
"""
import os

DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "results", "summary")
NONE = "none"       # the engine has no result for this test
ESC = str.maketrans({"\\": "\\\\", "\n": "\\n", "\r": "\\r", "\t": "\\t"})


def _unescape(s):
    if "\\" not in s:
        return s
    out, i = [], 0
    while i < len(s):
        if s[i] == "\\":
            out.append({"n": "\n", "r": "\r", "t": "\t", "\\": "\\"}[s[i + 1]])
            i += 1
        else:
            out.append(s[i])
        i += 1
    return "".join(out)


def _open(name, mode="r"):
    # newline: messages may hold odd line separators, only \n ends a line
    return open(os.path.join(DIR, name), mode, encoding="utf-8", errors="surrogatepass", newline="\n")


def write(data, suites):
    """data: {engine: {suite: {path: (status, kind, message)}}}"""
    os.makedirs(DIR, exist_ok=True)
    for f in os.listdir(DIR):
        if f.endswith((".tsv", ".tests.txt")):
            os.remove(os.path.join(DIR, f))
    for s in suites:
        tests = sorted({p for d in data.values() for p in d[s]})
        with _open(f"{s}.tests.txt", "w") as f:
            f.writelines(p + "\n" for p in tests)
        for i, d in data.items():
            with _open(f"{i}.{s}.tsv", "w") as f:
                for p in tests:
                    r = d[s].get(p, (NONE, "", ""))
                    if r != ("pass", "", ""):
                        f.write("\t".join((p, r[0], r[1], r[2].translate(ESC))) + "\n")


def read(engine, suite):
    if not os.path.exists(os.path.join(DIR, f"{engine}.{suite}.tsv")):
        return {}
    with _open(f"{suite}.tests.txt") as f:
        out = {p[:-1]: ("pass", "", "") for p in f}
    with _open(f"{engine}.{suite}.tsv") as f:
        for line in f:
            p, st, kind, msg = line[:-1].split("\t")
            if st == NONE:
                del out[p]
            else:
                out[p] = (st, kind, _unescape(msg))
    return out
