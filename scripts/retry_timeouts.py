#!/usr/bin/env python3
"""retry_timeouts.py — runs ON a measurement host after measure.sh.

A sweep fills every core, so a test near the 30 s limit can time out for lack
of CPU. This runs each timed-out test again with few neighbours and twice the
limit, and writes <engine>.<suite>.retry.json; gen_report.py prefers those.

Usage: retry_timeouts.py <outdir>
"""
import glob
import json
import os
import shutil
import subprocess
import sys

JSE = os.path.expanduser(os.environ.get("JSE", "~/develop/jsengines"))
HERE = os.path.dirname(os.path.abspath(__file__))
out = os.path.abspath(sys.argv[1])
work = os.path.join(JSE, "work/retry", os.path.basename(out))   # so that runs do not collide
env = dict(os.environ, PARALLEL="1", THREADS="4", TIMEOUT="60000")
ROOT = {"test262": JSE + "/test262/test", "enginetests": JSE + "/enginetests/tests",
        "scripts": JSE + "/scripts-suite/testdata/scripts"}
SUB = {"test262": "test", "enginetests": "enginetests/tests", "scripts": "testdata/scripts"}

for f in sorted(glob.glob(out + "/*.json")):
    name = os.path.basename(f)[:-5]
    if name.endswith(".retry") or os.path.exists(f"{out}/{name}.retry.json"):
        continue
    engine, part = name.split(".", 1)
    suite = part.split("@")[0]
    paths = set()
    for r in json.load(open(f)):
        msg = (r["result"].get("message") or "").lower()
        # SIGKILL: the kernel ran out of memory, maybe because of a neighbour
        if not r["result"]["pass"] and ("timed out" in msg or "killed by sigkill" in msg):
            p = r["file"]
            mark = {"test262": "test/"}.get(suite, SUB[suite] + "/")
            rel = p.split(mark, 1)[1]
            if os.path.exists(f"{ROOT[suite]}/{rel}"):      # else excluded since
                paths.add(rel)
    if not paths:
        continue
    tree = f"{work}/{name}"
    shutil.rmtree(tree, ignore_errors=True)
    dirs = set()
    for p in paths:
        dst = f"{tree}/{SUB[suite]}/{p}"
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copy(f"{ROOT[suite]}/{p}", dst)
        dirs.add(os.path.dirname(p))
    for d in dirs:
        for x in glob.glob(f"{ROOT[suite]}/{d}/*_FIXTURE*"):
            shutil.copy(x, f"{tree}/{SUB[suite]}/{d}/")
    tmp = f"{work}/out"
    shutil.rmtree(tmp, ignore_errors=True)
    kind = {"test262": "tree", "enginetests": "etree", "scripts": "stree"}[suite]
    subprocess.run(["bash", HERE + "/measure.sh", tmp, f"{engine}:{kind}={tree}"],
                   env=env, stdout=subprocess.DEVNULL)
    got = glob.glob(tmp + "/*.json")
    if got:
        ok = sum(r["result"]["pass"] for r in json.load(open(got[0])))
        shutil.move(got[0], f"{out}/{name}.retry.json")
        print(f"{name}: {len(paths)} timed out, {ok} runs pass now", flush=True)
    else:
        print(f"{name}: retry failed", flush=True)
