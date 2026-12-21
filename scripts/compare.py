#!/usr/bin/env python3
"""compare.py — a new measurement against the published one (results/summary/).
Usage: compare.py <engine> <suite> <directory with <engine>.<suite>.json>"""
import os
import sys

import gen_report
import summary

engine, suite, where = sys.argv[1:4]
gen_report.RAW = os.path.abspath(where)
new, old = gen_report.engine_results(engine, "harness", (suite,))[suite], summary.read(engine, suite)
if not new:
    sys.exit("no results in " + where)


def score(d):
    v = [r[0] for r in d.values()]
    return f"{v.count('pass'):,} of {v.count('pass') + v.count('fail'):,} pass"


print(f"\n{engine} on {suite}\n  here:      {score(new)}\n  published: {score(old)}")
diff = sorted(p for p in new.keys() | old.keys() if new.get(p, ("no result",))[0] != old.get(p, ("no result",))[0])
print(f"  {len(diff)} tests differ" if diff else "  every verdict is the same")
for p in diff[:40]:
    a, b = old.get(p, ("no result", "", "")), new.get(p, ("no result", "", ""))
    print(f"    {p}: {a[0]} -> {b[0]}  {(b[2] or a[2]).splitlines()[0][:140] if (b[2] or a[2]) else ''}")
