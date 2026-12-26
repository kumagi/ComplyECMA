"""measure.py — does an engine give memory back? Writes one JSON file for the Memory page.

Usage: python3 memory/measure.py <out.json> [--jobs N] [--part i/n] [--kind memory|slow] [--only case,case] [--engines id,id]

cases/  Each runs with 64 and with 256 steps, every step making ~1 MiB of garbage and every
        eighth step asking for a collection where the shell can. The difference of the two
        peaks, per step, is what the engine kept; the start-up size cancels out. If it kept
        something, 1024 steps tell a leak from a cache that fills up.
slow/   Each runs once, for its time and its peak.

Needs GNU time (/usr/bin/time, or $GNU_TIME) and the engines under $JSE. Peaks are the
resident size of the process, so keep the machine from swapping. The cases of one --part are
measured on one machine for every engine, except for memory runs repeated with
--again OLD.json, which takes only those that met the time limit, say on a crowded machine.
Merge parts with `measure.py --merge out.json a.json b.json`; later files win.
"""
import argparse
import concurrent.futures as cf
import glob
import json
import os
import re
import subprocess
import sys
import tempfile
import time

HERE = os.path.dirname(os.path.abspath(__file__))
JSE = os.environ.get("JSE", os.path.expanduser("~/develop/jsengines"))
TIME = os.environ.get("GNU_TIME", "/usr/bin/time")
LIMIT = 40          # seconds per run
KEEPS = 25          # MiB per 100 steps from which a second, longer look is taken
FLAGS = {
    "beastjs": ["--memory-limit", "3G"],
    "boa": ["--debug-object"],
    "brimstone": ["--expose-test-262", "--expose-gc", "--annex-b"],
    "chakracore": ["-test262", "-CollectGarbage"],
    "graaljs": ["--experimental-options", "--js.test262-mode", "--js.ecmascript-version=staging",
                "--js.temporal", "--js.shadow-realm", "--js.explicit-resource-management", "--vm.Xmx300m"],
    "jillclimb": ["--agents"],
    "libjs": ["--use-test262-global"],
    "node": ["--no-warnings", "--expose-gc"],
    "nova": ["eval", "-n", "--expose-internals"],
    "quickjsorig": ["--std"],
    "quickjsoxide": ["--test262", "--script"],
}
# The JVM would rather grow its heap than collect. Go engines without a gc() of their own
# (Goja, beastjs) get a low GOGC instead, which makes Go collect more often.
# .NET gets a heap limit like the JVM's (0x12C00000 is 300 MiB).
ENV = dict(os.environ, PATH=f"{JSE}/node/bin:{JSE}/jre/bin:{os.environ['PATH']}", LC_ALL="C.UTF-8",
           TZ="UTC", CE_JVM="-Xmx300m", GOGC="20",
           DOTNET_GCHeapHardLimit="12C00000")


def run(engine, source, tmp, name):
    js, peak = f"{tmp}/{name}.{engine}.js", f"{tmp}/{name}.{engine}.kb"
    with open(js, "w") as f:
        # Brimstone's own print writes nothing.
        f.write(("print = function (s) { console.log(s); };\n" if engine == "brimstone" else "") + source)
    if engine == "ekuma":
        cmd = ["sh", "-c", 'ulimit -t 60; ulimit -d 3000000; exec "$0" "$@"', f"{JSE}/ekuma/bin/ekuma-run"]
    else:
        cmd = [f"{JSE}/tools/run/{engine}.sh"]
    t = time.time()
    p = subprocess.run([TIME, "-q", "-o", peak, "-f", "%M", "timeout", "-s", "KILL", str(LIMIT), *cmd,
                        *FLAGS.get(engine, []), js], capture_output=True, env=ENV, stdin=subprocess.DEVNULL)
    s = round(time.time() - t, 2)
    # An engine that floods its output would keep the searches below busy for hours.
    ends = [o if len(o) < 40000 else o[:20000] + b"\n" + o[-20000:] for o in (p.stdout, p.stderr)]
    out = b"\n".join(ends).decode("utf8", "replace")
    r = {"mb": int(open(peak).read().split()[-1]) // 1024, "s": s, "ok": "DONE" in out}
    os.remove(js)
    if not r["ok"]:
        if s >= LIMIT - 1 or p.returncode in (137, 152) and s > 10:    # ours, or the wrapper's CPU limit
            r["why"] = "timeout"
        elif p.returncode == 137:
            r["why"] = "killed"
            print(f"{name} on {engine} was killed: measure it again with fewer --jobs", file=sys.stderr)
        elif m := re.search(r"ERR (\d+) (.{0,160})", out):
            r["why"], r["step"] = m[2].replace(js, "case.js").replace(JSE, ""), int(m[1])
        else:
            text = re.sub(r"\S*" + re.escape(os.path.dirname(js)) + r"/", "", out.replace(js, "case.js").replace(JSE, "")).strip()
            r["why"] = f"exit {p.returncode}: " + " ".join(text.split())[-160:]
    return r


def memory(engine, name, code, tmp):
    """{"kept": MiB kept per 100 steps} or {"none": why there is no answer}."""
    driver = open(f"{HERE}/driver.js").read()
    log = {}

    def at(n):
        log[n] = run(engine, f"{driver}{code}\ndrive({n});\n", tmp, f"{name}.{n}")
        return log[n]

    def rate(a, b):
        return round((log[b]["mb"] - log[a]["mb"]) / (b - a) * 100)

    first = at(4)
    if not first["ok"]:
        return {"none": first["why"], "runs": log}
    for small, large in ((64, 256), (16, 64)):
        a = log[small] if small in log else at(small)
        b = at(large) if a["ok"] else a
        if b["ok"]:
            break
        if b["why"] != "timeout":           # four steps fit and more do not: the heap is full
            return {"kept": None, "full": b["why"], "runs": log}
    else:
        return {"none": "timeout", "runs": log}
    r = {"kept": rate(small, large)}
    if r["kept"] >= KEEPS and large == 256:
        c = at(1024)
        if c["ok"]:
            r["kept"] = rate(large, 1024)
        elif c["why"] != "timeout":
            r = {"kept": None, "full": c["why"]}
    return {**r, "runs": log}


def slow(engine, name, code, tmp):
    head = ('var print_=typeof print==="function"?print:function(s){console.log(s);};var result;\n')
    r = run(engine, f'{head}{code}\nprint_("DONE "+result);\n', tmp, f"slow.{name}")
    return r


def main():
    if sys.argv[1:2] == ["--merge"]:
        out = {"memory": {}, "slow": {}}
        for f in sys.argv[3:]:
            for kind, cases in json.load(open(f)).items():
                for c, e in cases.items():
                    out[kind].setdefault(c, {}).update(e)
        write(sys.argv[2], out)
        return
    ap = argparse.ArgumentParser()
    ap.add_argument("out")
    ap.add_argument("--jobs", type=int, default=4)
    ap.add_argument("--part", default="0/1")
    ap.add_argument("--kind", choices=("memory", "slow"))
    ap.add_argument("--only")
    ap.add_argument("--engines")
    ap.add_argument("--again", metavar="OLD.json", help="only what met the time limit in this earlier result")
    o = ap.parse_args()
    i, n = map(int, o.part.split("/"))
    ids = o.engines.split(",") if o.engines else ["ekuma"] + sorted(
        os.path.basename(f)[:-3] for f in glob.glob(f"{JSE}/tools/run/*.sh"))
    old = json.load(open(o.again)) if o.again else None

    def wanted(kind, name, e):
        r = old[kind].get(name, {}).get(e) if old else None
        return not old or r and any(x.get("why") == "timeout" for x in r.get("runs", {0: r}).values())

    jobs = []
    for kind, d, fn in (("memory", "cases", memory), ("slow", "slow", slow)):
        if o.kind not in (None, kind):
            continue
        for k, f in enumerate(sorted(glob.glob(f"{HERE}/{d}/*.js"))):
            name = os.path.basename(f)[:-3]
            if k % n == i and (not o.only or name in o.only.split(",")):
                code = re.sub(r"^/\*---.*?---\*/\n", "", open(f).read(), flags=re.S)
                jobs += [(kind, name, e, fn, code) for e in ids if wanted(kind, name, e)]
    out = {"memory": {}, "slow": {}}
    with tempfile.TemporaryDirectory() as tmp, cf.ThreadPoolExecutor(o.jobs) as pool:
        futures = {pool.submit(fn, e, name, code, tmp): (kind, name, e) for kind, name, e, fn, code in jobs}
        for f in cf.as_completed(futures):
            kind, name, e = futures[f]
            out[kind].setdefault(name, {})[e] = f.result()
    write(o.out, out)


def write(path, out):
    """One line per case, so that git shows which case changed."""
    with open(path, "w") as f:
        f.write("{" + ",\n".join(
            f'"{kind}": {{\n' + ",\n".join(f"{json.dumps(c)}: {json.dumps(dict(sorted(e.items())))}"
                                           for c, e in sorted(cases.items())) + "}"
            for kind, cases in out.items()) + "}\n")


if __name__ == "__main__":
    main()
