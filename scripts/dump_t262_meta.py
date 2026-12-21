#!/usr/bin/env python3
"""dump_t262_meta.py — dump {test-path: description} for every
test262 test into results/raw/test262-desc.json so gen_report.py can show
hover descriptions without shipping the whole suite.
"""
import json
import os
import re

JSE = os.path.expanduser(os.environ.get("JSE", "~/develop/jsengines"))
ROOT = os.path.join(JSE, "test262", "test")
OUT = os.path.join(JSE, "results", "raw", "test262-desc.json")

DESC_RE = re.compile(r"^description:\s*(.+?)\s*$", re.M)
FM_RE = re.compile(r"/\*---(.*?)---\*/", re.S)


def descriptions(root):
    meta = {}
    for dirpath, _dirs, files in os.walk(root):
        for fn in files:
            if not fn.endswith(".js") or fn.endswith("_FIXTURE.js"):
                continue
            full = os.path.join(dirpath, fn)
            rel = "test/" + os.path.relpath(full, root).replace(os.sep, "/")
            try:
                head = open(full, encoding="utf-8",
                            errors="replace").read(8192)
            except OSError:
                continue
            desc = ""
            m = FM_RE.search(head)
            if m:
                d = DESC_RE.search(m.group(1))
                if d:
                    desc = d.group(1).strip().strip('"').strip("'")
            meta[rel] = desc
    return meta


def main():
    meta = descriptions(ROOT)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w") as f:
        json.dump(meta, f, separators=(",", ":"))
    print(f"wrote {OUT}: {len(meta)} entries")


if __name__ == "__main__":
    main()
