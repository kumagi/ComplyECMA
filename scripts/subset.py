#!/usr/bin/env python3
"""subset.py <list.json> <dir> — copy some enginetests (and the fixtures beside
them) into <dir>/enginetests/tests, for `measure.sh … <engine>:etree=<dir>`."""
import json, os, shutil, sys
src = os.path.expanduser(os.environ.get("JSE", "~/develop/jsengines")) + "/enginetests/tests"
dst = os.path.join(sys.argv[2], "enginetests/tests")
shutil.rmtree(dst, ignore_errors=True)
n, dirs = 0, set()
for k in json.load(open(sys.argv[1])):
    if os.path.exists(os.path.join(src, k)):
        os.makedirs(os.path.join(dst, os.path.dirname(k)), exist_ok=True)
        shutil.copy(os.path.join(src, k), os.path.join(dst, k))
        dirs.add(os.path.dirname(k)); n += 1
for d in dirs:
    for f in os.listdir(os.path.join(src, d)):
        if "_FIXTURE" in f:
            shutil.copy(os.path.join(src, d, f), os.path.join(dst, d, f))
print(n, "tests")
