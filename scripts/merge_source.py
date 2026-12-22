#!/usr/bin/env python3
"""merge_source.py — put a run of one source's enginetests into results/raw.

When only tests/<source>/ of the suite has changed, there is no need to run the
other 11,000 tests again: measure a tree that holds just that directory
(measure.sh ... <engine>:etree=<dir>, measure_ekuma.sh ... enginetests/<source>),
bring the suite into suite-src/, then replace that source's records in the results
of the last full sweep.

Do not use collect.sh for such a run: it would put the partial results in the place
of the full ones. Copy results/<run> of each host and the suite by hand.

Usage: merge_source.py <source> <directory with the hosts' results>
"""
import glob
import json
import os
import re
import sys

RAW = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "results", "raw")
source, incoming = sys.argv[1:]
mine = re.compile(r"(?:^|/)tests/%s/" % re.escape(source))
suite = os.path.join(RAW, "..", "..", "suite-src", "enginetests", "tests")


def current(path):
    """Tests taken out of the suite since the run do not come back."""
    return os.path.exists(os.path.join(suite, path.strip().rsplit("enginetests/tests/", 1)[-1].removeprefix("tests/")))


def load(path):
    return json.load(open(path)) if os.path.exists(path) else []


engines = {}
for f in sorted(glob.glob(incoming + "/**/*.enginetests.json", recursive=True)):
    engine = os.path.basename(f).split(".")[0]
    if engine in engines:
        sys.exit(f"{engine}: two results, {engines[engine]} and {f}")
    engines[engine] = f
for engine, f in engines.items():
    for kind in (".json", ".retry.json"):
        new = [r for r in load(f[:-len(".json")] + kind) if mine.search(r["file"]) and current(r["file"])]
        path = os.path.join(RAW, f"{engine}.enginetests{kind}")
        old = load(path)
        rows = [r for r in old if not mine.search(r["file"])] + new
        if rows != old:
            json.dump(rows, open(path, "w"))
        if kind == ".json":
            print(f"{engine}: {len(new)} records in, {len(rows)} in all")
for f in glob.glob(incoming + f"/**/ekuma.enginetests.{source}.failures.txt", recursive=True):
    where = os.path.dirname(f)
    with open(os.path.join(RAW, os.path.basename(f)), "w") as out:
        out.writelines(l for l in open(f) if current(l.split("\t")[0]))
    with open(os.path.join(RAW, "ekuma.enginetests.all.txt"), "w") as out:
        out.writelines(l for l in open(os.path.join(where, "ekuma.enginetests.all.txt")) if current(l))
    with open(os.path.join(RAW, "ekuma.enginetests.log"), "a") as out:
        out.write(open(os.path.join(where, "ekuma.enginetests.log"), errors="replace").read())
    print("ekuma:", sum(1 for _ in open(f)), "failures")
