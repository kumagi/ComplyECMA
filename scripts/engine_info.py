#!/usr/bin/env python3
"""engine_info.py — print engines.yaml entry fields as shell-friendly key=value.
Usage: engine_info.py <engine-id> [field ...]
With no fields, prints all scalar fields. Lists are joined by ','."""
import sys
import yaml

REG = "engines.yaml"
import os
REG = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "engines.yaml")

def main():
    eid = sys.argv[1]
    fields = sys.argv[2:]
    with open(REG) as f:
        engines = yaml.safe_load(f)
    for e in engines:
        if e.get("id") == eid:
            if not fields:
                fields = [k for k, v in e.items() if not isinstance(v, (list, dict))]
            for k in fields:
                v = e.get(k, "")
                if isinstance(v, list):
                    v = ",".join(str(x) for x in v)
                print(f"{k}={v}")
            return 0
    print(f"unknown engine: {eid}", file=sys.stderr)
    return 1

sys.exit(main())
