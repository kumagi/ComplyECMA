"""report_site.py — render the ComplyECMA static site into report/.

gen_report.py aggregates results/raw into plain data and calls build().
Styles and client code live as real files in scripts/site/.

  index.html                        the field: every test as one light
  cat/<category>.html               the stress tests of one category
  engine/, engine/<id>/, engine/<id>/tests/<suite>/
  tests/, tests/<suite>/, tests/excluded/, method/
  memory/                           what engines keep in memory (results/memory.json)
  assets/field.js                   verdicts of all engines, packed, in field order
  assets/paths.js                   the test behind each light, same order
  assets/browse-corpus.js           stress test rows (no sources)
  assets/browse-div.js              test262 rows
  assets/{browse,common,index}.js, assets/site.css, assets/font.woff2
  assets/t/<n>.js                   source and error messages of a few tests,
                                    loaded when a test is opened
  og/<page>.png                     link-preview image of every page (og_cards.py)

The site knows two suites, test262 and "stress" (everything else). The latter
is measured as two, scripts and enginetests; RAW maps between them.
"""
import base64
import datetime
import hashlib
import html
import json
import os
import re
import shutil
from collections import Counter

import logo
import og_cards as og
from categories import CATEGORIES, FAMILIES

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, "site")

URL = "https://comply-ecma.kumagi.com/"     # link previews need absolute URLs
SUITES = ["test262", "stress"]
RAW = {"test262": ["test262"], "stress": ["scripts", "enginetests"]}
SUITE_NAME = {"test262": "test262", "stress": "stress tests"}
SUITE_DESC = {
    "test262": "The official ECMAScript conformance suite, maintained by TC39.",
    "stress": "Regression and torture tests that engine projects wrote for themselves, sorted by what they test.",
}
# project that wrote a stress test -> engines measured here that come from it
PROJECT = {"ekuma": "ekuma", "v8": "node", "spidermonkey": "spidermonkey", "spidermonkey-jit": "spidermonkey",
           "jerryscript": "jerryscript", "duktape": "duktape", "goquickjs": "goquickjs", "lumen": "lumen",
           "jillclimb": "jillclimb",
           "graaljs": "graaljs", "nova": "nova", "quickjs": "quickjs", "rhino": "rhino", "v7": "v7",
           "njs-unit": "njs", **{i: i for i in ("ant", "brimstone", "chakracore", "echojs", "jint", "kodjodevf", "lebjs", "libjs",
                                                "njs", "otto", "primjs", "ssrlive", "yantra")}}
SPECIMEN = "scripts:direct-eval/a-block-level-function-of-eval-code-is-hoisted-over-a-catch-parameter.js"
# pages that have moved: old address -> new one
MOVED = {"cat/intl-time.html": "cat/dates.html", "cat/metaprog.html": "cat/proxies.html", "cat/memory.html": "cat/crash.html",
         "cat/builtins.html": "cat/", "cat/semantics.html": "cat/control.html", "cat/misc.html": "cat/",
         "tests/scripts/index.html": "tests/stress/", "tests/enginetests/index.html": "tests/stress/"}
# test262 top-level areas in display order
AREAS = ["language", "built-ins", "intl402", "staging", "annexB", "harness"]
FAILCH = "AETXC"
FEW = 20        # below this many verdicts a cell shows a fraction, not a colour
BIN = 150       # target tests per spectrum bin
SHARDS = 4096   # files in assets/t/; browse.js has the same number

ICON = f'<link rel="icon" href="{logo.favicon()}">'


def esc(s):
    return html.escape(str(s))


def jdump(obj):
    """JSON safe inside <script>: no '<' means no </script> or <!-- trouble."""
    return (json.dumps(obj, ensure_ascii=False, separators=(",", ":"))
            .replace("<", "\\u003c").replace("\u2028", "\\u2028")
            .replace("\u2029", "\\u2029"))


def read(name):
    with open(os.path.join(SITE, name), encoding="utf-8") as f:
        return f.read()


def pct(p, t, digits=1):
    """Percentage that never rounds an imperfect score up to 100."""
    if not t:
        return "–"
    if p == t:
        return "100%"
    v = p / t * 100
    s = f"{v:.{digits}f}"
    if float(s) >= 100:
        s = f"{int(v * 100) / 100:.2f}" if digits else "99"
    return s + "%"


_NOISE = re.compile(r"^Unless required by applicable|^This Source Code Form|"
                    r"^\|(jit-test|reftest)\||^Any copyright is dedicated", re.I)


def clean_text(s):
    """Drop YAML block markers, stray quotes and license boilerplate."""
    s = (s or "").strip()
    if s in (">", "|", ">-", "|-", ">+", "|+") or _NOISE.search(s):
        return ""
    if len(s) > 1 and s[0] == s[-1] and s[0] in "\"'":
        s = s[1:-1].replace("''", "'").replace('\\"', '"')
    return s


def clean_desc(desc, path):
    """Corpus descriptions are often '<source> <path>' — that says nothing."""
    d = clean_text(desc)
    stem = path.rsplit("/", 1)[-1].removesuffix(".js")
    if d.removesuffix(".js").endswith(stem):
        return ""
    # 'assigned-exec.js' described as 'assigned exec'
    return "" if _plain(d) == _plain(stem) else d


def _plain(s):
    return re.sub(r"[\W_]+", "", s).lower()


def heat(p, t, href="", tip="", digits=0):
    """Contents of one heat-table cell."""
    if not t:
        return '<span class="none" data-tip="No results">·</span>'
    tag, attr = ("a", f' href="{esc(href)}"') if href else ("span", "")
    tip = esc(tip or f"{p:,} of {t:,} pass")
    if t < FEW:
        return f'<{tag} class="few"{attr} data-tip="{tip}">{p}/{t}</{tag}>'
    v = round(p / t * 100)
    hi = " hi" if v >= 45 else ""   # text colour flips here (site.css)
    return (f'<{tag} class="h{hi}"{attr} style="--v:{v}" data-tip="{tip}">'
            f'{pct(p, t, digits)}</{tag}>')


def area_key(path):
    """test262 path -> the section it belongs to ('language/expressions/class',
    'built-ins/Array')."""
    parts = path.split("/")[1:-1]
    deep = parts[:2] in (["language", "expressions"], ["language", "statements"])
    return "/".join(parts[:3 if deep else 2]) or "?"


def shown(r):
    """Path of a test as the site shows it: stress tests start with their project."""
    return "ekuma/" + r["p"] if r.get("suite") == "scripts" else r["p"]


def np36(n):
    s = ""
    while True:
        n, d = divmod(n, 36)
        s = "0123456789abcdefghijklmnopqrstuvwxyz"[d] + s
        if not n:
            return s


def median(xs):
    xs = sorted(xs)
    n = len(xs)
    return (xs[n // 2] if n % 2 else (xs[n // 2 - 1] + xs[n // 2]) / 2) if n else 0


MEMDIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "memory")
MEMORY = os.path.join(MEMDIR, "..", "results", "memory.json")
KEPT, SLOW = 25, 5      # MiB per 100 steps, seconds: from here on a cell is not lit
MEM_GROUPS = (
    ("control", "Ordinary garbage", "Every engine should manage these."),
    ("unreachable", "Out of reach", "The program has no way left to get at it."),
    ("pending", "Waiting forever", "Something waits for an event that never comes, and holds on to more than it needs."),
    ("small", "A small thing holds a large one", "The program keeps an object that no longer has a use for the large one."),
    ("pieces", "A piece of a long string", "The program keeps a few characters. Does the whole string stay?"),
    ("containers", "Emptied containers", "The contents are gone. Does the space they took stay?"),
)
CRASH = re.compile(r"panicked|overflowed its stack|fatal runtime|fatal error|entered unreachable code|dumped core|core dumped|[Ss]egmentation|exit (134|139):")
NOMEM = re.compile(r"memory|heap (space|size)|exit 10:|[Aa]llocation (of|failed)|alloc failed|OOM")


def reason(s):
    """An engine's own message, short and without the paths of the measuring machine."""
    s = re.sub(r"^exit \d+: ", "", re.sub(r"\S*/tmp/\S*/", "", s))
    m = re.search(r"\w*(?:Error|Exception|error): .*", s)
    s = m[0] if m else "refused with an error"
    return s if len(s) <= 120 else s[:117] + "..."


def mem_state(r):
    """(class, label, tooltip) of one engine's result in one memory case."""
    if not r:
        return "none", "·", "not measured"
    if "none" in r:
        return "none", "·", "too slow to tell" if r["none"] == "timeout" else reason(r["none"])
    if r["kept"] is None:
        if not (NOMEM.search(r["full"]) or CRASH.search(r["full"])):
            return "none", "·", reason(r["full"])
        n = max(int(k) for k in r["runs"])
        return "full", "full", f"ran out of memory within {n:,} steps"
    k = max(0, r["kept"])
    return ("ok", "", f"{k} MiB kept per 100 steps") if k < KEPT else ("kept", f"{k}" if k < 1000 else f"{k / 1000:.1f}k", f"{k:,} MiB kept per 100 steps")


def slow_state(r):
    if not r:
        return "none", "·", "not measured"
    if r["ok"]:
        tip = f'{r["s"]:.1f} seconds, {r["mb"]:,} MiB at most'
        return ("ok", "", tip) if r["s"] < SLOW else ("kept", f'{r["s"]:.0f}', tip)
    w = r["why"]
    if w == "timeout":
        return "kept", ">40", "stopped after 40 seconds"
    if NOMEM.search(w):
        return "full", "full", "ran out of memory"
    return ("full", "died", "the process died") if CRASH.search(w) else ("none", "·", reason(w))


class Site:
    def __init__(self, out, engines, deferred, data, corpus, t262, code, rev,
                 sources, excluded):
        self.out, self.engines, self.deferred = out, engines, deferred
        self.data, self.corpus, self.t262 = data, corpus, t262
        self.code, self.rev, self.sources = code, rev, sources
        self.excluded = excluded
        self.cats = [c for c in CATEGORIES if any(r["cat"] == c[0] for r in corpus)]
        self.no = {c: f"{k + 1:02}" for k, (c, *_x) in enumerate(self.cats)}
        self.all_cats = {c: [n, c] for c, n, _d in CATEGORIES}
        self.ids = [e["id"] for e in engines]
        self.now = datetime.datetime.now()
        self.n_suite = {"test262": len(t262), "stress": len(corpus)}
        self.n_all = len(t262) + len(corpus)

        self.name, self.sub = {}, {}
        for e in engines:
            m = re.match(r"^(.*?)\s*(?:\((.*)\))?$", e["name"])
            self.name[e["id"]] = m.group(1)
            self.sub[e["id"]] = e.get("variant") or m.group(2) or e["family"]
        self.eng_list = [[i, self.name[i]] for i in self.ids]

        self.score = {i: {s: self._score(i, s) for s in SUITES} for i in self.ids}
        # tests whose verdict depends on a $262 hook the engine's shell lacks
        self.unm = {i: {s: sum(x[0] == "unmeasurable" for x in self.results(i, s))
                        for s in SUITES} for i in self.ids}
        self.ran = {i: {s: self.score[i][s][1] + self.unm[i][s] for s in SUITES} for i in self.ids}
        self.n_excl = sum(len(v) for v in excluded.values())
        self.cards = {}
        self._areas()
        self._spectrum()
        self._categories()
        self._field()
        self.load_memory()

    # ------------------------------------------------------ aggregation --

    def results(self, eid, suite):
        for r in RAW[suite]:
            yield from self.data[eid].get(r, {}).values()

    def _score(self, eid, suite):
        v = [x[0] for x in self.results(eid, suite)]
        p = v.count("pass")
        return p, p + v.count("fail")

    def _areas(self):
        """{area: {eid: [pass, total]}} per suite, plus test262 top areas. The
        areas of the stress tests are the projects they come from."""
        self.top = {i: {a: [0, 0] for a in AREAS} for i in self.ids}
        self.area = {s: {} for s in SUITES}
        self.area_n = {s: Counter() for s in SUITES}
        for suite, rows in (("test262", self.t262), ("stress", self.corpus)):
            for r in rows:
                k = area_key(r["p"]) if suite == "test262" else r["src"]
                self.area_n[suite][k] += 1
                per = self.area[suite].setdefault(k, {})
                for i, ch in zip(self.ids, r["e"]):
                    if ch != "P" and ch not in FAILCH:
                        continue
                    cells = [per.setdefault(i, [0, 0])]
                    if suite == "test262":
                        cells.append(self.top[i].setdefault(r["p"].split("/")[1], [0, 0]))
                    for c in cells:
                        c[0] += ch == "P"
                        c[1] += 1

    def _spectrum(self):
        """Cut test262, in path order, into ~equal bins that never straddle a
        top-level area; record each engine's pass rate (0..1000) per bin."""
        groups, labels, sizes = [], [], []
        rate = {i: [] for i in self.ids}
        by = {}
        for r in self.t262:
            by.setdefault(r["p"].split("/")[1], []).append(r)
        order = [a for a in AREAS if a in by] + sorted(set(by) - set(AREAS))
        for a in order:
            rows = sorted(by[a], key=lambda r: r["p"])
            k = max(1, round(len(rows) / BIN))
            groups.append([a, len(sizes), k])
            for b in range(k):
                part = rows[len(rows) * b // k:len(rows) * (b + 1) // k]
                dirs = list(dict.fromkeys(area_key(r["p"]) for r in part))
                labels.append(dirs[0] if len(dirs) == 1 else
                              f"{dirs[0]} … {dirs[-1].split('/', 1)[-1]}")
                sizes.append(len(part))
                for j, i in enumerate(self.ids):
                    ch = [r["e"][j] for r in part]
                    p = ch.count("P")
                    n = p + sum(c in FAILCH for c in ch)
                    # floor, so that 1000 always means "every test passed"
                    rate[i].append(p * 1000 // n if n else 0)
        med = [int(median([rate[i][b] for i in self.ids]))
               for b in range(len(sizes))]
        self.spec = {"groups": groups, "labels": labels, "n": sizes,
                     "rate": rate, "median": med}

    def _categories(self):
        """category x engine [pass, total]."""
        self.cat = {c: {i: [0, 0] for i in self.ids} for c, *_ in self.cats}
        self.cat_n = Counter(r["cat"] for r in self.corpus)
        for r in self.corpus:
            for i, ch in zip(self.ids, r["e"]):
                if ch == "P" or ch in FAILCH:
                    c = self.cat[r["cat"]][i]
                    c[0] += ch == "P"
                    c[1] += 1

    def _field(self):
        """Every test in the order of the lights, in groups. common.js draws it."""
        big = {a for a, n in Counter("/".join(r["p"].split("/")[1:3]) for r in self.t262).items() if n >= 1300}
        by = {}
        for r in self.t262:
            top, sub = r["p"].split("/")[1:3]
            deep = top in ("language", "built-ins")
            k = f"{top}/{sub}" if deep and f"{top}/{sub}" in big else f"{top}/other" if deep else top
            by.setdefault(k, []).append(("test262", r))
        order = {a: n for n, a in enumerate(AREAS)}
        groups = [[k, k, "test262", by[k], ""] for k in
                  sorted(by, key=lambda k: (order.get(k.split("/")[0], 9), k.endswith("/other"), k))]
        for c, name, _d in self.cats:
            groups.append([self.no[c], name, "stress", [("stress", r) for r in sorted(
                (r for r in self.corpus if r["cat"] == c), key=lambda r: (r["src"], r["p"]))], c])
        flat = [r for g in groups for _s, r in g[3]]
        packed = {}
        for j, i in enumerate(self.ids):        # two bits a test: 0 fail, 1 pass, 2 no verdict
            b = bytearray((len(flat) + 3) // 4)
            for k, r in enumerate(flat):
                ch = r["e"][j]
                b[k >> 2] |= (1 if ch == "P" else 0 if ch in FAILCH else 2) << (k % 4 * 2)
            packed[i] = base64.b64encode(b).decode()
        self.field = {"groups": [[a, n, s, len(rows), c] for a, n, s, rows, c in groups],
                      "ids": self.ids, "names": [self.name[i] for i in self.ids], "v": packed}
        # front coding: length of the prefix shared with the path before, in base 36, then the rest
        paths, last = [], ""
        for r in flat:
            p = shown(r)
            k = 0
            while k < min(len(p), len(last)) and p[k] == last[k]:
                k += 1
            paths.append(np36(k) + " " + p[k:])
            last = p
        self.paths = paths

    # ------------------------------------------------------- page shell --

    def meta(self, rel, title, desc, card):
        """Description, canonical URL and Open Graph tags; queues the image."""
        page = rel.removesuffix("index.html")
        png = (re.sub(r"(/?index)?\.html$", "", rel) or "index").replace("/", "-") + ".png"
        self.cards[png] = card
        tags = [("og:type", "website"), ("og:site_name", "ComplyECMA"), ("og:title", title),
                ("og:description", desc), ("og:url", URL + page),
                # the hash makes chat and social caches fetch a changed image
                ("og:image", f"{URL}og/{png}?v={og.key(card)}"), ("og:image:type", "image/png"),
                ("og:image:width", og.W), ("og:image:height", og.H), ("og:image:alt", f"ComplyECMA: {title}")]
        return (f'<meta name="description" content="{esc(desc)}">\n<link rel="canonical" href="{URL}{page}">\n'
                + "".join(f'<meta property="{k}" content="{esc(v)}">\n' for k, v in tags)
                + '<meta name="twitter:card" content="summary_large_image">')

    def og_bars(self, scores, height=200):
        """One bar per engine, best first."""
        v = sorted((p / t for p, t in scores if t >= FEW), reverse=True)
        return og.bars(v, height) if v else ""

    def og_strip(self, i, suite):
        """test262 in path order, or the same picture of another suite."""
        if suite == "test262":
            return og.strips([self.spec["rate"][i]], self.spec["groups"], 128)
        j = self.ids.index(i)
        rows = [r["e"][j] for r in sorted(self.corpus, key=lambda r: (self.no[r["cat"]], r["p"]))]
        n, rate = 120, []
        for b in range(n):
            part = rows[len(rows) * b // n:len(rows) * (b + 1) // n]
            p = part.count("P")
            t = p + sum(c in FAILCH for c in part)
            rate.append(p * 1000 // t if t else 0)
        return og.strips([rate], [["", 0, n]], 128)

    def shell(self, rel, title, body, here="", scripts="", *, desc, card, og_title=""):
        base = "../" * rel.count("/")
        nav = "".join(
            f'<a href="{base}{h}"{" aria-current=page" if here == k else ""}>{t}</a>'
            for k, h, t in (("engine", "engine/", "Engines"), ("cat", "cat/", "Categories"),
                            ("tests", "tests/", "Tests"), ("memory", "memory/", "Memory"),
                            ("method", "method/", "Method")))
        doc = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#0b0a1f">
<title>{esc(title)}</title>{ICON}
{self.meta(rel, og_title or title.split(" | ")[0], desc, card)}
<link rel="preload" href="{base}assets/font.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="{base}assets/site.css?v={self.v}"></head><body>
<div class="top"><div class="wrap"><a class="brand" href="{base}index.html">{logo.svg()}</a>
<nav aria-label="Site">{nav}</nav></div></div>
<main class="wrap">{body}</main>
<footer class="wrap"><div class="foot">{self.footer(base)}</div></footer>
<script src="{base}assets/common.js?v={self.v}"></script>
{scripts}
</body></html>"""
        path = os.path.join(self.out, rel)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "w", encoding="utf-8", errors="replace") as f:
            f.write(doc)

    def footer(self, base):
        return (f'<p>Generated {self.now:%Y-%m-%d %H:%M}. test262 at revision '
                f'<a href="https://github.com/tc39/test262/tree/{esc(self.rev)}">'
                f'<code>{esc(self.rev)}</code></a>. Test sources keep their '
                f'upstream licenses: <a href="{base}licenses/">license texts</a>.</p>')

    def page_cfg(self, base, **kw):
        return {"engines": self.eng_list, "base": base, "rev": self.rev,
                "v": self.v, "cats": self.all_cats, **kw}

    def thin_list(self, base, **kw):
        return (f"<script>window.PAGE={jdump(self.page_cfg(base, **kw))}</script>"
                f'<script src="{base}assets/browse.js?v={self.v}"></script>')

    LIST = '<div id="list"><p class="empty">Loading tests…</p></div>'

    def pack(self, rows):
        """Columnar corpus rows; browse.js unpack() is the reader."""
        srcs, sidx, cats = [], {}, list(self.all_cats)
        cidx = {c: i for i, c in enumerate(cats)}
        out = []
        for r in rows:
            s = (r["src"], r["srcn"], r["lic"])
            if s not in sidx:
                sidx[s] = len(srcs)
                srcs.append(s)
            row = [RAW["stress"].index(r["suite"]), r["p"], sidx[s], cidx[r["cat"]],
                   clean_desc(r["d"], r["p"]), clean_desc(r["h"], r["p"]), r["e"]]
            out.append(row)
        return {"suites": RAW["stress"], "srcs": srcs, "cats": cats, "rows": out}

    # ----------------------------------------------------------- pieces --

    @staticmethod
    def dots(text, cls="", tag="span", at=""):
        """Text that common.js redraws as a dot matrix; without it, plain text."""
        return f'<{tag} class="{f"dots {cls}".strip()}"{f" id={at}" if at else ""}>{esc(text)}</{tag}>'

    def field_box(self, base, sel="", hint=True):
        """The field of lights. sel: engine shown, or none for how many engines pass each test."""
        attr = f' data-sel="{sel}"' if sel else ""
        h = '<p class="pick" aria-live="polite">Select a light to see its test.</p>' if hint else ""
        label = f"{self.name[sel]}: which of {self.n_all:,} tests pass" if sel else "How many engines pass each test"
        return (f'<div class="field"{attr} data-base="{base}"><div class="lab"></div>'
                f'<canvas role="img" aria-label="{esc(label)}"></canvas><i class="at" hidden></i><div class="lab b2"></div>'
                f'<div class="key"></div>{h}</div>')

    def field_js(self, base):
        return (f'<script src="{base}assets/field.js?v={self.v}"></script>'
                f'<script>CE.field(document.querySelector(".field"),"{self.v}")</script>')

    def compare(self, me=""):
        opt = "".join(f'<option value="{i}">{esc(self.name[i])}</option>' for i in self.ids if i != me)
        return f'<label class="cmp">Compare with<select><option value="">nobody</option>{opt}</select></label>'

    def meters(self, base, me=""):
        """Category x engine, every cell a level meter that opens the tests behind it."""
        head = "".join(f'<th data-i="{i}"><a href="{base}engine/{i}/">{esc(self.name[i])}</a></th>' for i in self.ids)
        rows = ""
        for fam, cs in FAMILIES:
            cs = [c for c in cs if c in self.cats]
            for k, (c, n, _d) in enumerate(cs):
                cells = "".join(
                    f'<td data-i="{i}">' + self.meter(*self.cat[c][i], f"{base}cat/{c}.html?e={i}&r=fail&sort=myfails",
                                                      f"{self.name[i]}, {n}") + "</td>" for i in self.ids)
                rows += (f'<tr{" class=fam" if not k else ""}><td class="fm">{esc(fam) if not k else ""}</td>'
                         f'<td class="no">{self.no[c]}</td><th scope="row"><a href="{base}cat/{c}.html">{esc(n)}</a></th>'
                         f'<td class="n">{self.cat_n[c]:,}</td>{cells}</tr>')
        return (f'<div class="scroll"><table class="eq" style="--n:{len(self.ids)}"><thead><tr><th colspan="4"></th>{head}</tr></thead>'
                f'<tbody>{rows}</tbody></table></div>')

    @staticmethod
    def meter(p, t, href, what):
        if not t:
            return '<span class="none">·</span>'
        tip = f"{what}: {pct(p, t)}, {p:,} of {t:,} pass"
        return (f'<a class="m" href="{esc(href)}" data-tip="{esc(tip)}" style="--v:{p / t * 100:.1f}%">'
                f'<span class="vh">{pct(p, t)}</span></a>')

    def elink(self, i, base):
        return f'<a href="{base}engine/{i}/">{esc(self.name[i])}</a>'

    def bar(self, label, p, t, href="", tick=None, note="", me=False, mono=False):
        tag, at = ("a", f' href="{esc(href)}"') if href else ("div", "")
        tk = f'<b style="left:calc({tick:.1f}% - 1px)"></b>' if tick is not None else ""
        w = p / t * 100 if t else 0
        return (f'<{tag} class="bar{" me" if me else ""}"{at}>'
                f'<span class="l{" mono" if mono else ""}" title="{esc(label)}">{esc(label)}</span>'
                f'<span class="t"><i style="width:{w:.2f}%"></i>{tk}</span>'
                f'<span class="v num">{pct(p, t)}</span>'
                f'<span class="n num">{note}</span></{tag}>')

    def ranking(self, suite):
        """Engines with at least FEW verdicts, best first."""
        r = [i for i in self.ids if self.score[i][suite][1] >= FEW]
        return sorted(r, key=lambda i: -self.score[i][suite][0] / self.score[i][suite][1])

    def scores_table(self, base):
        head = "".join(f'<th class="r">{esc(a)}</th>' for a in AREAS)
        rows = []
        for i in self.ids:
            p, t = self.score[i]["test262"]
            td = [f'<td class="r"><a href="{base}engine/{i}/tests/test262/"><b>{pct(p, t)}</b></a><small>{p:,}</small></td>']
            td += [f'<td class="r dim">{pct(*self.top[i][a])}</td>' for a in AREAS]
            p, t = self.score[i]["stress"]
            u = self.unm[i]["stress"]
            td.append(f'<td class="r"><a href="{base}engine/{i}/tests/stress/"><b>{pct(p, t)}</b></a>'
                      f'<small>{f"{u:,} not measurable" if u else f"{p:,}"}</small></td>')
            rows.append(f'<tr><th scope="row">{self.elink(i, base)}'
                        f'<small>{esc(self.sub[i])}</small></th>{"".join(td)}</tr>')
        return (f'<div class="scroll"><table class="data"><thead><tr><th>Engine</th>'
                f'<th class="r">test262</th>{head}<th class="r">stress tests</th></tr></thead>'
                f'<tbody>{"".join(rows)}</tbody></table></div>')

    def area_table(self, suite, base, limit=30):
        """Areas (rows, largest first) x engines, every cell a filtered list."""
        eng = [i for i in self.ids if self.score[i][suite][1]]
        head = "".join(f'<th class="rot"><a href="{base}engine/{i}/tests/{suite}/">'
                       f'{esc(self.name[i])}</a></th>' for i in eng)

        def row(a, n):
            # trailing slash: 'Array' must not also match 'ArrayBuffer'
            q = f"q=test/{a}/" if suite == "test262" else f"src={a}"
            tds = "".join(
                "<td>" + heat(*self.area[suite][a].get(i, (0, 0)),
                              href=f"{base}engine/{i}/tests/{suite}/?{q}&r=fail&sort=myfails",
                              tip="{} · {}: {:,} of {:,} pass".format(
                                  a, self.name[i], *self.area[suite][a].get(i, (0, 0)))).replace("%</", "</")
                + "</td>" for i in eng)
            return (f'<tr><th scope="row"><a href="{base}tests/{suite}/?{q}">{esc(a)}'
                    f'</a></th><td class="num muted"><span>{n:,}</span></td>{tds}</tr>')
        ar = [(a, n) for a, n in self.area_n[suite].most_common() if a in self.area[suite]]
        tbl = (f'<div class="scroll"><table class="heat areas" style="--n:{len(eng)}"><thead><tr>'
               f'<th>{"Area" if suite == "test262" else "Project"}</th><th>Tests</th>{head}</tr></thead><tbody>%s</tbody></table></div>')
        h = tbl % "".join(row(a, n) for a, n in ar[:limit])
        if len(ar) > limit:
            h += (f'<details style="margin-top:14px"><summary>Show the other '
                  f'{len(ar) - limit} areas</summary>'
                  + tbl % "".join(row(a, n) for a, n in ar[limit:]) + "</details>")
        return h

    SCALE = ('<div class="scale"><span>0%%</span><i></i><span>100%% of tests pass</span>'
             '%s</div>')

    # ------------------------------------------------------------ index --

    def curated(self):
        """Short lists of corpus tests worth opening first. Only shared
        scripts count, and only engines that ran all of them."""
        use = [j for j, i in enumerate(self.ids)
               if self.ran[i]["stress"] >= self.n_suite["stress"] * .97]
        rows = []
        for r in self.corpus:
            if r["suite"] != "scripts" or r["k"] == SPECIMEN:
                continue
            v = [r["e"][j] for j in use]
            p, f = v.count("P"), sum(c in FAILCH for c in v)
            rows.append((p, f, v.count("T"), r))
        n = len(use)

        def pick(cond, key, k=12):
            """Best k, at most two per directory so no family dominates."""
            seen, out = Counter(), []
            for x in sorted((x for x in rows if cond(x)), key=key):
                d = x[3]["p"].split("/")[0]
                if seen[d] < 2:
                    seen[d] += 1
                    out.append(x[3])
                if len(out) == k:
                    break
            return out
        size = lambda x: len(self.code.get(x[3]["k"]) or "")
        return {
            "split": pick(lambda x: min(x[0], x[1]) >= n // 3,
                          lambda x: (-min(x[0], x[1]), size(x))),
            "hard": pick(lambda x: 0 < x[0] <= 3 and x[1] >= n - 4,
                         lambda x: (-x[0], size(x))),
            "hang": pick(lambda x: x[2], lambda x: (-x[2], size(x))),
        }

    def specimen(self):
        """One short test in full, with who passes."""
        r = next((r for r in self.corpus if r["k"] == SPECIMEN), None)
        if not r:
            return ""
        n = r["e"].count("P")
        who = "".join(f'<li class="{"P" if ch == "P" else "F"}">{self.elink(i, "")}</li>' for i, ch in zip(self.ids, r["e"]))
        code = (self.code.get(SPECIMEN) or "").strip()
        return f"""
<section id="specimen"><h2>What is <code>g</code>?</h2><div class="spec"><pre class="src" data-hl>{esc(code)}</pre>
<div><p>A function declared inside <code>eval</code>, inside a catch block, is still visible after it.
<b>{n} of {len(self.ids)} engines</b> agree. <a href="tests/stress/?q={esc(shown(r))}">Open this test</a></p><ul class="who">{who}</ul></div></div></section>"""

    def index(self):
        n = len(self.ids)
        cur = self.curated()
        picked, lists = [], {}
        for key, rs in cur.items():
            lists[key] = list(range(len(picked), len(picked) + len(rs)))
            picked += rs
        tabs = "".join(
            f'<button type="button" data-list="{k}" aria-pressed="false">{l}</button>'
            for k, l in (("split", "Engines split evenly"),
                         ("hard", "Almost nobody passes"),
                         ("hang", "Something hangs")) if lists[k])
        # The page opens on all engines together: no engine is the site's own choice.
        mid = {s: f"{median([self.score[i][s][0] / self.score[i][s][1] * 100 for i in self.ids if self.score[i][s][1]]):.1f}%"
               for s in ("test262", "stress")}
        rack = (f'<button type="button" data-i="" data-name="All {n}" data-sub="engines together" data-t="{mid["test262"]}" '
                f'data-s="{mid["stress"]}" aria-pressed="true"><canvas aria-hidden="true"></canvas><b>All {n} engines</b></button>')
        rack += "".join(
            f'<button type="button" data-i="{i}" data-sub="{esc(self.sub[i])}" data-t="{pct(*self.score[i]["test262"])}" '
            f'data-s="{pct(*self.score[i]["stress"])}" aria-pressed="false"><canvas aria-hidden="true"></canvas>'
            f'<b>{esc(self.name[i]).replace("/", "/<wbr>")}</b><span>{pct(*self.score[i]["test262"])}</span></button>' for i in self.ids)
        body = f"""
<header class="hero big"><h1>{self.n_all:,} ways to get JavaScript wrong.</h1>
<p class="lede">Every light below is one test. The more engines get it right, the brighter it is. <a href="#engines">Choose an engine</a> to see its own lights.</p></header>
<div class="read" id="read"><div><a class="dots js" id="r-name" href="engine/">All {n}</a><small id="r-sub">engines together</small></div>
<div>{self.dots(mid["test262"], at="r-t")}<small><span class="mid">median </span>of test262</small></div>
<div>{self.dots(mid["stress"], at="r-s")}<small><span class="mid">median </span>of stress tests</small></div>{self.compare().replace("<label", "<label hidden", 1)}</div>
{self.field_box("")}
<section id="engines"><h2>Choose an engine</h2><p class="sub">{n} engines, best test262 score first. <a href="engine/">All scores and versions</a></p>
<div class="rack">{rack}</div></section>
<section id="categories"><h2>{len(self.cats)} ways to stress an engine</h2><p class="sub">{len(self.corpus):,} tests beyond test262, sorted by what they attack.
The numbers match the lower band of lights. Select a meter to see what that engine fails.</p>{self.meters("")}</section>
{self.specimen()}
<section id="notable"><div class="shead"><div><h2>Tests worth opening</h2>
<p class="sub">Select a test to read its source and see who passes.</p></div>
<div class="seg" role="group" aria-label="Choose a list">{tabs}</div></div>
<div id="list"></div>
<p style="margin-top:22px"><a href="tests/">Search and filter all {self.n_all:,} tests</a></p></section>"""
        self.shell("index.html", "ComplyECMA: how much of ECMAScript each engine gets right", body, "index", scripts=(
                       f"<script>window.PAGE={jdump(self.page_cfg('', rows=self.pack(picked), lists=lists))}</script>"
                       f'<script src="assets/browse.js?v={self.v}"></script>{self.field_js("")}'
                       f'<script src="assets/index.js?v={self.v}"></script>'),
                   og_title=f"{self.n_all:,} ways to get JavaScript wrong",
                   desc=f"{n} JavaScript engines, from V8 to tiny embedded interpreters, on {self.n_suite['test262']:,} "
                        f"test262 conformance tests and {len(self.corpus):,} stress tests.",
                   card=og.title(f"{self.n_all:,} ways to get JavaScript wrong", "", self.og_wall(330), 60))

    # -------------------------------------------------- category pages --

    def cat_pages(self):
        base = "../"
        for c, name, desc in self.cats:
            rows = [r for r in self.corpus if r["cat"] == c]
            src = Counter(r["src"] for r in rows).most_common()
            lic = sorted({r["lic"] for r in rows if r["lic"]})
            cells = "".join(f'<li>{self.meter(*self.cat[c][i], f"?e={i}&r=fail&sort=myfails", self.name[i])}'
                            f'<b>{pct(*self.cat[c][i], 0).rstrip("%")}</b><span>{esc(self.name[i])}</span></li>' for i in self.ids)
            body = f"""
<header class="hero"><div class="crumb"><a href="../index.html">Home</a>/<a href="./">Categories</a>/</div>
<div class="numbered">{self.dots(self.no[c], "js")}<h1>{esc(name)}</h1></div><p class="lede">{esc(desc)} <b>{len(rows):,} tests</b>.</p></header>
<ol class="meters" style="--n:{len(self.ids)};--half:{(len(self.ids) + 1) // 2}">{cells}</ol>
<section><h2>Tests</h2>{self.LIST}</section>
<section><h2>Where these tests come from</h2>
<p class="sub">{', '.join(f'{esc(self.src_name(s))} ({k:,})' for s, k in src)}. Licenses: {esc(', '.join(lic))}.</p></section>"""
            self.shell(f"cat/{c}.html", f"{name} | ComplyECMA", body, "cat",
                       desc=f"{len(rows):,} JavaScript stress tests, with source, run on {len(self.ids)} engines. {desc}",
                       og_title=f"{name}: {len(rows):,} JavaScript stress tests",
                       card=og.title(name, f"<b>{len(rows):,} tests</b>, {len(self.ids)} engines. {esc(desc)}",
                                     self.og_bars(self.cat[c].values(), 190)), scripts=(
                           f"<script>window.PAGE={jdump(self.page_cfg(base, rows=self.pack(rows)))}</script>"
                           f'<script src="{base}assets/browse.js?v={self.v}"></script>'))
        fams = ""
        for fam, cs in FAMILIES:
            fams += f'<section><h2>{esc(fam)}</h2><div class="cards">' + "".join(
                f'<a href="{c}.html">{self.dots(self.no[c], "js")}<b>{esc(n)}</b><span>{self.cat_n[c]:,} tests</span>'
                f'<small>{esc(d)}</small></a>' for c, n, d in cs if (c, n, d) in self.cats) + "</div></section>"
        self.shell("cat/index.html", "Categories | ComplyECMA", f"""
<header class="hero"><h1>Categories</h1>
<p class="lede">{len(self.corpus):,} stress tests, sorted by what they test, whichever project they came from.
<a href="../method/#sorting">How they are sorted</a></p></header>{fams}""", "cat", og_title="JavaScript stress tests by category",
                   desc=f"{len(self.corpus):,} tests sorted by what they test: " + ", ".join(n for _c, n, _d in self.cats) + ".",
                   card=og.title("Stress tests by category", f"<b>{len(self.corpus):,} tests</b> in {len(self.cats)} categories",
                                 og.strips([[self.cat[c][i][0] * 1000 // max(1, self.cat[c][i][1]) for c, *_ in self.cats] for i in self.ids],
                                           [[c, k, 1] for k, (c, *_x) in enumerate(self.cats)], 270, 3), 68))

    @staticmethod
    def src_name(s):
        return {"ekuma": "Ekuma", "v8": "V8", "spidermonkey": "SpiderMonkey", "spidermonkey-jit": "SpiderMonkey JIT",
                "jerryscript": "JerryScript", "duktape": "Duktape", "goquickjs": "go-quickjs", "lumen": "Lumen", "graaljs": "GraalJS",
                "jillclimb": "jillclimb",
                "nova": "Nova", "quickjs": "QuickJS-NG", "rhino": "Rhino", "v7": "V7"}.get(s, s)

    # ---------------------------------------------------------- method --

    def method_page(self):
        own = []
        for i in self.ids:
            mine = [s for s, e in PROJECT.items() if e == i]
            rows = [r["e"][self.ids.index(i)] for r in self.corpus if r["src"] in mine]
            if not rows:
                continue
            p, t = self.score[i]["stress"]
            q = rows.count("P")
            u = q + sum(c in FAILCH for c in rows)
            own.append(f'<tr><th scope="row">{self.elink(i, "../")}</th><td class="r">{len(rows):,}</td><td class="r">{pct(q, u)}</td>'
                       f'<td class="r">{pct(p, t)}</td><td class="r"><b>{pct(p - q, t - u)}</b></td></tr>')
        srcs = "".join(
            f'<tr><td>{esc(s)}</td><td><a href="../licenses/{esc(lf)}">{esc(l)}</a></td>'
            f'<td><code>{esc(rv[:12])}</code></td><td class="r">{k:,}</td></tr>'
            for s, l, rv, k, lf in self.sources)
        defer = "".join(f'<tr><th scope="row">{esc(e["name"])}</th><td>{esc(e.get("note", ""))}</td></tr>' for e in self.deferred)
        body = f"""
<header class="hero"><h1>Method</h1><p class="lede">What is measured, how, and what the numbers cannot tell you.</p></header>
<section class="prose"><h2>Two suites</h2>
<p><b><a href="../tests/test262/">test262</a></b> is the official conformance suite. Its {self.n_suite['test262']:,} files follow the specification
clause by clause. Each runs in sloppy and strict mode and passes only if both runs pass.</p>
<p><b><a href="../tests/stress/">Stress tests</a></b> are {len(self.corpus):,} regression and torture tests that engine projects wrote for themselves.
They run once, in the mode their project runs them in.</p>
<p>{self.n_excl:,} more were collected but do not count, because they check something ECMAScript does not define, such as shell functions,
WebAssembly or the wording of error messages. <a href="../tests/excluded/">See each one and why</a>.</p></section>
<section class="prose"><h2>The same harness for everyone</h2>
<p>Stress tests expect the shell of the engine they were written for. Here they load their project's own helper files plus one shared
replacement for shell functions, written in ES5 so that older engines can load it too.</p>
<p>Most engines run through test262-harness and eshost. Ekuma is a Go library and uses its own runner, with its list of expected failures emptied,
so that its failures are reported raw.</p>
<p><b>Not measurable is not a failure.</b> Some tests need a hook such as <code>$262.createRealm</code>, which not every engine's shell offers.
Those results do not count towards the score.</p></section>
<section id="sorting" class="prose"><h2>How stress tests are sorted</h2>
<p>A script goes to the topic with the most evidence in its path, its description and its source. A script that checks nothing and only has to
finish is a crash regression. Many tests touch several topics, and a program decides, so some will be in a place you would not have chosen.</p></section>
<section id="own"><h2>Home advantage</h2><p class="sub">An engine is developed against its own project's tests, so it does well on them.
The last column leaves those out.</p>
<div class="scroll"><table class="data fit"><thead><tr><th>Engine</th><th class="r">Tests from its project</th><th class="r">Passes of those</th>
<th class="r">All stress tests</th><th class="r">Without its own</th></tr></thead><tbody>{''.join(own)}</tbody></table></div></section>
{self.versions('../engine/')}
<section><h2>Not measured</h2><div class="prose"><p>Many engines here come from the <a href="https://zoo.js.org/">JavaScript engines zoo</a>,
whose build recipes we use. Of the engines listed there, those with a change to their code in 2026 were added, except:</p>
<ul><li><b>tiny-js, bali, SandboxJS, qsa and JS-Interpreter by echosoar</b> cannot load the files every test262 test needs.</li>
<li><b>AssemblyScript, elk, Espruino, ts2c and ucode</b> run languages close to JavaScript, by their own account.</li>
<li><b>sablejs</b> compiles to JavaScript that another engine runs, and <b>ejscript</b> has become a TypeScript library.</li>
<li><b>BESEN and mJS</b> changed only their documentation.</li><li><b>Mocha</b>, Netscape's first engine, has no free license.</li></ul></div><div class="scroll"><table class="data fit"><tbody>{defer}</tbody></table></div></section>
<section id="sources"><h2>Sources and licenses</h2><p class="sub">Each test file keeps its upstream copyright and license header.</p>
<div class="scroll"><table class="data"><thead><tr><th>Upstream suite</th><th>License</th><th>Revision</th>
<th class="r">Tests</th></tr></thead><tbody>{srcs}</tbody></table></div></section>"""
        self.shell("method/index.html", "Method | ComplyECMA", body, "method", og_title="How ComplyECMA measures JavaScript engines",
                   desc="Which tests count, how they run, how they are sorted, and which builds were measured.",
                   card=og.title("Method", "Which tests count, how they run,<br>and which builds were measured.", self.og_wall(200), 110))

    # ---------------------------------------------------------- memory --

    def load_memory(self):
        """results/memory.json with the cases' titles and sources (memory/measure.py made it)."""
        got = json.load(open(MEMORY))
        self.mem = {"memory": [], "slow": []}
        for kind, d in (("memory", "cases"), ("slow", "slow")):
            for c, res in got[kind].items():
                head, code = re.match(r"/\*---\n(.*?)\n---\*/\n(.*)", open(os.path.join(MEMDIR, d, c + ".js")).read(), re.S).groups()
                meta = dict(x.split(": ", 1) for x in head.split("\n"))
                self.mem[kind].append({"id": c, "code": code, "e": res, **meta})
            self.mem[kind].sort(key=lambda x: x["title"].lower())
        # An engine that keeps even ordinary garbage says nothing about the other cases.
        self.mem_out = [i for i in self.ids if any(
            mem_state(x["e"].get(i))[0] in ("kept", "full") for x in self.mem["memory"] if x["group"] == "control")]
        self.mem_ids = [i for i in self.ids if i not in self.mem_out and any(i in x["e"] for x in self.mem["memory"])]
        self.mem_score = {}
        for i in self.mem_ids:
            st = [mem_state(x["e"].get(i))[0] for x in self.mem["memory"] if x["group"] != "control"]
            self.mem_score[i] = (st.count("ok"), sum(x != "none" for x in st))

    def mem_table(self, rows, ids, state, kind, foot=""):
        head = "".join(f'<th class="rot"><a href="../engine/{i}/">{esc(self.name[i])}</a></th>' for i in ids)
        out = ""
        for x in rows:
            if isinstance(x, str):
                out += f'<tr class="grp"><th colspan="{len(ids) + 1}" scope="rowgroup">{x}</th></tr>'
                continue
            cells = ""
            for i in ids:
                st, label, tip = state(x["e"].get(i))
                cells += (f'<td><span class="mc {st}" data-tip="{esc(self.name[i] + ": " + tip)}">{esc(label)}'
                          f'{"" if label else f"<span class=vh>{esc(tip)}</span>"}</span></td>')
            out += (f'<tr class="t" id="{x["id"]}"><th scope="row"><button type="button" aria-expanded="false">{esc(x["title"])}</button></th>{cells}</tr>'
                    f'<tr class="det" hidden><td colspan="{len(ids) + 1}"><div class="fold">{self.mem_detail(x, ids, state, kind)}</div></td></tr>')
        return (f'<div class="scroll"><table class="heat mem" style="--n:{head.count("</th>")}"><thead><tr><th></th>{head}</tr></thead>'
                f'<tbody>{foot}{out}</tbody></table></div>')

    def mem_engine(self, i, base):
        """The memory cases on an engine's own page, in the order of the Memory page: a cell leads to its program there."""
        page, name = f"{base}memory/", esc(self.name[i])
        intro = f'<section class="mine"><h2>Memory</h2><p class="sub">Outside the scores. '
        slow = [x for x in self.mem["slow"] if i in x["e"]]
        if not slow and i not in self.mem_ids:
            return intro + f'{name} is not in the <a href="{page}">memory measurements</a>.</p></section>'

        def row(title, cases, state):
            cells = ""
            for x in cases:
                st, label, tip = state(x["e"].get(i))
                tip = esc(f'{x["title"]}: {tip}')
                cells += f'<a class="mc {st}" href="{page}#{x["id"]}" data-tip="{tip}" aria-label="{tip}">{esc(label)}</a>'
            return f'<div class="mrow"><h3>{title}</h3><div>{cells}</div></div>'

        if i in self.mem_ids:
            ok, ran = self.mem_score[i]
            text = f'{name} gives memory back in <b>{ok} of the {ran}</b> programs it can run. '
            rows = "".join(row(title, [x for x in self.mem["memory"] if x["group"] == g], mem_state) for g, title, _t in MEM_GROUPS)
            key = ('<span><i class="ok"></i>given back, or within 5 seconds</span><span><i class="kept"></i>MiB kept per 100 steps, or seconds taken</span>'
                   .replace("5 seconds", f"{SLOW} seconds"))
        else:
            text = f'What {name} gives back cannot be told: it kept even ordinary garbage in the way it is run here. '
            rows, key = "", f'<span><i class="ok"></i>within {SLOW} seconds</span><span><i class="kept"></i>seconds taken</span>'
        return (f'{intro}{text}Select a cell to see its program and <a href="{page}">all engines</a>.</p>{rows}'
                f'{row("Programs that take too long", slow, slow_state) if slow else ""}'
                f'<div class="key">{key}<span><b>full</b> ran out of memory</span><span><b>died</b> the process crashed</span><span><b>·</b> no result</span></div></section>')

    def mem_detail(self, x, ids, state, kind):
        """What opens under a row: laid out like detail() in browse.js, results left, source right."""
        link = lambda i: f'<a href="../engine/{i}/">{esc(self.name[i])}</a>'
        bad, good, rest = [], [], {}
        for i in ids:
            r = x["e"].get(i)
            st, label, tip = state(r)
            if st == "ok":
                good.append(i)
            elif st == "none":
                rest.setdefault(tip, []).append(i)
            else:
                peak = max(v["mb"] for v in r["runs"].values()) if "runs" in r else r["mb"]
                size = float("inf") if st == "full" else (r["kept"] if kind == "memory" else r["s"])
                what = label if st == "full" else f"{label} MiB" if kind == "memory" else f"{label} s"
                bad.append((-size, f'<tr><td>{link(i)}</td><td data-tip="{esc(tip)}">{esc(what)}</td><td>{peak:,} MiB</td></tr>'))
        h = ""
        if bad:
            t, c = ("What stays", "Per 100 steps") if kind == "memory" else ("Where it takes long", "Time")
            h += (f'<h4>{t}</h4><table class="kept"><thead><tr><th>Engine</th><th>{c}</th><th>Peak memory</th></tr></thead>'
                  f'<tbody>{"".join(row for _, row in sorted(bad, key=lambda b: b[0]))}</tbody></table>')
        li = ""
        if good:
            li += f'<li><p><i class="sw"></i>{", ".join(map(link, good))}</p></li>'
        if li:
            h += f'<h4>{"Given back" if kind == "memory" else f"Within {SLOW} seconds"}</h4><ul class="errs">{li}</ul>'
        if rest:
            h += '<h4>No result</h4><ul class="errs">' + "".join(
                f'<li><p>{", ".join(map(link, es))}</p><pre class="msg" tabindex="0">{esc(m)}</pre></li>' for m, es in rest.items()) + "</ul>"
        d = "cases" if kind == "memory" else "slow"
        hint = ("<code>step</code> runs again and again. What is put into <code>keep</code> is meant to stay, everything else is garbage. "
                if kind == "memory" else "")
        return (f'<div class="dg"><div>{h}</div><div><h4>Program</h4><pre class="src" data-hl tabindex="0">{esc(x["code"].strip())}</pre>'
                f'<p class="from">{hint}<a href="https://github.com/kumagi/ComplyECMA/blob/main/memory/{d}/{x["id"]}.js" '
                f'target="_blank" rel="noopener">{x["id"]}.js on GitHub</a></p></div></div>')

    def memory_page(self):
        mem, ids = self.mem["memory"], self.mem_ids
        rows = []
        for g, title, text in MEM_GROUPS:
            these = [x for x in mem if x["group"] == g]
            rows += [f"<b>{title}.</b> {text}", *these]
        total = "".join(f"<td>{self.mem_score[i][0]}<small>/{self.mem_score[i][1]}</small></td>" for i in ids)
        n = sum(x["group"] != "control" for x in mem)
        out = ""
        if self.mem_out:
            names = [self.name[i] for i in self.mem_out]
            names = ", ".join(names[:-1]) + " and " + names[-1] if len(names) > 1 else names[0]
            out = (f'<p>{esc(names)} kept even the ordinary garbage of the first group in the way it is run here, so the other cases '
                   f'would say nothing about it.</p>')
        body = f"""
<header class="hero"><h1>Memory</h1><p class="lede">Does an engine give back what a program no longer needs? {n} small programs make garbage
over and over, and the question is whether the process keeps growing.</p>
<p class="note">These programs were written while looking for memory problems in Ekuma, so they favor Ekuma: many of the problems have been fixed there,
and no other engine has had that chance. Nothing here counts towards a score.</p></header>
<section style="padding-top:0"><h2>What stays behind</h2>
<p class="sub">A lit cell means the memory came back. A number is what stayed: MiB for every 100 steps of a program, most of which
make 1 MiB of garbage per step, so 100 is often all of it. Select a row to see its program.</p>
{self.mem_table(rows, ids, mem_state, "memory", f'<tr class="sum"><th scope="row">Cases given back, of those that ran</th>{total}</tr>')}
<div class="key"><span><i class="ok"></i>given back</span><span><i class="kept"></i>kept, MiB per 100 steps</span>
<span><b>full</b> ran out of memory</span><span><b>·</b> not supported, refused or too slow to tell</span></div></section>
<section><h2>Programs that take too long</h2>
<p class="sub">{len(self.mem["slow"])} programs that are cheap with the right algorithm and expensive with the obvious one. A lit cell finished within
{SLOW} seconds, a number is the seconds it took.</p>
{self.mem_table(self.mem["slow"], [i for i in self.ids if any(i in x["e"] for x in self.mem["slow"])], slow_state, "slow")}
<div class="key"><span><i class="ok"></i>within {SLOW} seconds</span><span><b>&gt;40</b> stopped after 40 seconds</span><span><b>died</b> the process crashed</span>
<span><b>full</b> ran out of memory</span><span><b>·</b> not supported or refused</span></div></section>
<section class="prose"><h2>How to read this</h2>
<p><b>None of this is conformance.</b> ECMAScript does not say when memory is released, so these results count towards no score.
Some of what is kept follows from a deliberate choice: a short piece that points into a long string makes <code>slice()</code> fast.</p>
<p><b>Kept is not always lost.</b> Some engines hold caches that they empty only when memory runs short. Node.js does so with long scripts
passed to <code>eval</code>: with a small heap it stops growing. And an engine that is lit everywhere can still leak in a way nobody thought of here.</p>
<p><b>How it is measured.</b> A case runs with 64 and with 256 steps, and the difference in peak memory counts, so the size of the
engine itself cancels out. Every eighth step asks for a garbage collection where the shell has a way to do so. When something stayed, 1,024 steps tell a leak
from a cache that fills up. Slow engines run 16 and 64 steps. Engines on the JVM get a heap of 300 MiB, and JerryScript has 20 MiB.
Less than {KEPT} MiB for 100 steps counts as given back.</p>{out}
<p>Porffor, EchoJS and Wine are missing here. The first two compile each program before they run it, and Wine runs in a container,
so the peak memory of the process would not be that of the program.</p>
<p>Times come from one run on a machine that was running two other programs as well: read them as orders of magnitude.</p>
<p>To run the programs yourself, see <a href="https://github.com/kumagi/ComplyECMA/tree/main/memory"><code>memory/</code> in the repository</a>.</p></section>"""
        rate = [[1000 if mem_state(x["e"].get(i))[0] == "ok" else 0 for x in mem if x["group"] != "control"] for i in ids]
        self.shell("memory/index.html", "Memory | ComplyECMA", body, "memory", og_title="Which JavaScript engines give memory back?",
                   desc=f"{n} small programs that make garbage over and over, run on {len(ids)} JavaScript engines: what is released, and what stays.",
                   card=og.title("Memory", f"<b>{n} programs</b> make garbage over and over.<br>Which engines give it back?",
                                 og.strips(rate, [["all", 0, len(rate[0])]], 196, 2), 110), scripts=(
                       f'<script>window.PAGE={jdump(self.page_cfg("../"))}</script><script src="../assets/browse.js?v={self.v}"></script>'))

    # ---------------------------------------------------- engine pages --

    def gaps(self, i, suite, base, k=12):
        """Areas with the most failures; tick marks the median engine."""
        ar = [(a, v[i]) for a, v in self.area[suite].items()
              if i in v and v[i][1] > v[i][0]]
        ar.sort(key=lambda x: x[1][0] - x[1][1])
        out = []
        for a, (p, t) in ar[:k]:
            med = median([q / u * 100 for q, u in self.area[suite][a].values() if u])
            q = f"q=test/{a}/" if suite == "test262" else f"src={a}"
            out.append(self.bar(a if suite == "test262" else self.src_name(a), p, t, f"{base}engine/{i}/tests/{suite}/?{q}&r=fail",
                                med, f"{t - p:,} failing", mono=suite == "test262"))
        return "".join(out)

    def cat_bars(self, i, base):
        out = []
        for c, n, _d in self.cats:
            p, t = self.cat[c][i]
            if t:
                med = median([q / u * 100 for q, u in self.cat[c].values() if u])
                out.append(self.bar(f"{self.no[c]} {n}", p, t, f"{base}cat/{c}.html?e={i}&r=fail&sort=myfails", med, f"{t - p:,} failing"))
        return "".join(out)

    KEY = ('<div class="key"><span><i></i>%s</span>'
           '<span><i class="tick"></i>median of all engines</span></div>')

    def og_engine(self, i, suite, rank, sub=False):
        """Link preview of an engine page; test262 is always on it."""
        name, (p, t) = self.name[i], self.score[i][suite]
        p262, t262 = self.score[i]["test262"]
        conf = f"{name} passes {pct(p262, t262)} of test262" if t262 else name
        place = f"#{rank['test262'].index(i) + 1} of {len(rank['test262'])}" if t262 else ""
        if t < FEW:
            return {"og_title": f"{name} on {SUITE_NAME[suite]}", "desc": f"Not run on {name} yet. {conf}.",
                    "card": og.title(f"{name} on {SUITE_NAME[suite]}", f"Not run yet. <b>{esc(conf)}</b>.",
                                     self.og_strip(i, "test262") if t262 else "")}
        if suite != "test262":
            side = f"<b>{pct(p262, t262)}</b>on test262" if t262 else ""
            return {"og_title": f"{name} passes {pct(p, t)} of the stress tests",
                    "desc": f"{p:,} of {t:,} tests pass. {conf}. {SUITE_DESC[suite]}",
                    "card": og.score(name, "stress tests", pct(p, t), side, self.og_strip(i, suite))}
        if sub:
            best = [(a, self.top[i][a]) for a in ("language", "built-ins", "intl402") if self.top[i].get(a, [0, 0])[1]]
            side = "".join(f'{a} <b style="display:inline;font-size:40px;margin-left:12px">{pct(*v)}</b><br>' for a, v in best)
            extra = "By section: " + ", ".join(f"{a} {pct(*v)}" for a, v in best) + "."
        else:
            side = f"<b>{place}</b>JavaScript engines"
            extra = f"{self.sub[i]}. See what it gets wrong, test by test."
        return {"og_title": f"{name} on test262: {pct(p, t)} pass" if sub else conf, "desc": f"{p:,} of {t:,} tests pass, {place} engines. {extra}",
                "card": og.score(name, "test262 conformance", pct(p, t), side, self.og_strip(i, "test262"))}

    def ident(self, e):
        """Subtitle, a link to the engine's own site and a short description."""
        i, url = e["id"], e.get("homepage")
        home = ""
        if url:
            host = re.sub(r"^https?://(?:www\.)?|/$", "", url)
            home = (f'<a class="home" href="{esc(url)}" rel="noopener">{esc(host)}'
                    '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2h6v6M10 2 3 9" fill="none" '
                    'stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
                    '<span class="vh"> (official site)</span></a>')
        about = f'<p class="about">{esc(e["about"])}</p>' if e.get("about") else ""
        ver = f'<p class="ver">Version measured: {self.version(e)}</p>' if e.get("version") else ""
        return f'<div class="ident"><p class="lede">{esc(self.sub[i])}</p>{home}</div>{about}{ver}'

    @staticmethod
    def version(e):
        """The measured version, with its commit when built from a repository."""
        out = [f'<b>{esc(e["version"])}</b>'] + ([esc(e["embeds"])] if e.get("embeds") else [])
        if e.get("commit"):
            path = "src/commit" if "codeberg.org" in e["source"] else "commit"
            out.append(f'<a href="{esc(e["source"])}/{path}/{e["commit"]}" rel="noopener">{e["commit"][:7]}</a> '
                       f'({esc(e["commit_date"])})')
        return ", ".join(out)

    def versions(self, base=""):
        rows = "".join(f'<tr><th scope="row"><a href="{base}{e["id"]}/">{esc(self.name[e["id"]])}</a></th><td>{self.version(e)}</td></tr>'
                       for e in self.engines if e.get("version"))
        rev = f', on <a href="https://github.com/tc39/test262/commit/{self.rev}" rel="noopener">test262 {self.rev[:7]}</a>' if self.rev else ""
        return (f'<section id="versions"><h2>Versions measured</h2><p class="sub">Every score on this site comes from these builds{rev}. '
                f'Where a commit is given, the engine was built from it.</p><div class="vers"><table>{rows}</table></div></section>')

    def engine_pages(self):
        rank = {s: self.ranking(s) for s in SUITES}
        lst = lambda base, i, **kw: self.thin_list(base, focus=i, **kw)
        for e in self.engines:
            i, base = e["id"], "../../"
            facts = []
            for s in SUITES:
                p, t = self.score[i][s]
                u = self.unm[i][s]
                facts.append(f'<div><a href="tests/{s}/">{self.dots(pct(p, t))}</a><small>of {SUITE_NAME[s]}, #{rank[s].index(i) + 1} of {len(rank[s])}</small>'
                             f'<small>{p:,} of {t:,}{f", {u:,} not measurable" if u else ""}</small></div>')
            note = f'<p class="note">{esc(e["variant_note"])}</p>' if e.get("variant_note") else ""
            body = f"""
<header class="hero"><div class="crumb"><a href="{base}index.html">Home</a>/<a href="../">Engines</a>/</div>
{self.dots(self.name[i], "js", "h1")}{self.ident(e)}{note}</header>
<div class="read">{''.join(facts)}{self.compare(i)}</div>
{self.field_box(base, i)}
<section><div class="two"><div><h2>Stress tests by category</h2><div class="bars">{self.cat_bars(i, base)}</div></div>
<div><h2>Where test262 failures concentrate</h2><div class="bars">{self.gaps(i, 'test262', base, 16)}</div></div></div>{self.KEY % 'share passing'}</section>
{self.mem_engine(i, base)}
<section><h2>Every test</h2>{self.LIST}</section>"""
            self.shell(f"engine/{i}/index.html", f"{self.name[i]} | ComplyECMA", body, "engine",
                       scripts=self.field_js(base) + lst(base, i, data=["corpus", "div"]),
                       **self.og_engine(i, "test262", rank))

            base = "../../../../"
            for s in SUITES:
                p, t = self.score[i][s]
                u = self.unm[i][s]
                other = next(x for x in SUITES if x != s)
                cov = f" Another {u:,} could not be measured because the engine's shell lacks a test hook." if u else ""
                left = self.gaps(i, s, base, 16)
                mid = f'<div><h2>By {"section" if s == "test262" else "project"}, most failures first</h2><div class="bars">{left}</div></div>'
                if s == "stress":
                    mid = f'<div><h2>By category</h2><div class="bars">{self.cat_bars(i, base)}</div></div>' + mid
                body = f"""
<header class="hero"><div class="crumb"><a href="{base}index.html">Home</a>/<a href="{base}engine/">Engines</a>/<a href="../../">{esc(self.name[i])}</a>/</div>
<h1>{esc(self.name[i])} on {SUITE_NAME[s]}</h1></header>
<div class="read"><div>{self.dots(pct(p, t), "js")}<small>{p:,} of {t:,} tests pass, #{rank[s].index(i) + 1} of {len(rank[s])} engines</small></div></div>
<p class="muted">{cov} See also {esc(self.name[i])} on <a href="../{other}/">{SUITE_NAME[other]}</a>, or <a href="{base}tests/{s}/">all engines on {SUITE_NAME[s]}</a>.</p>
<section><div class="{"two" if s == "stress" else ""}">{mid}</div>{self.KEY % "share passing"}</section>
<section><h2>Tests</h2>{self.LIST}</section>"""
                self.shell(f"engine/{i}/tests/{s}/index.html", f"{self.name[i]} on {SUITE_NAME[s]} | ComplyECMA",
                           body, "engine", scripts=lst(base, i, suite=s, data=["div" if s == "test262" else "corpus"]),
                           **self.og_engine(i, s, rank, sub=True))

        self.shell("engine/index.html", "Engines | ComplyECMA", f"""
<header class="hero"><h1>Engines</h1><p class="lede">{len(self.ids)} engines, ordered by test262 pass rate.
The columns after test262 split it by top-level directory.</p></header>
{self.scores_table('../')}{self.versions()}""", "engine", og_title="JavaScript engines by test262 pass rate",
                   desc="Conformance scores of " + ", ".join(self.name[i] for i in rank["test262"]) + ".",
                   card=og.title(f"{len(self.ids)} JavaScript engines, ranked", "", og.board(
                       [(self.name[i], pct(*self.score[i]["test262"])) for i in rank["test262"][:12]], 6), 60))

    # ----------------------------------------------------- suite pages --

    def suite_pages(self):
        base = "../../"
        for s in SUITES:
            order = sorted((i for i in self.ids if self.score[i][s][1]), key=lambda i: -self.score[i][s][0] / self.score[i][s][1])
            bars = "".join(self.bar(
                self.name[i], *self.score[i][s], f"{base}engine/{i}/tests/{s}/",
                note="{:,} of {:,}".format(*self.score[i][s])) for i in order)
            stress = s == "stress"
            left = (f' {self.n_excl:,} more <a href="{base}tests/excluded/">were left out</a> because they do not test the language.' if stress else "")
            cats = (f'<section><h2>By category</h2><p class="sub">Select a meter to see what that engine fails there.</p>{self.meters(base)}</section>' if stress else "")
            what = (("By project", "Where the tests come from. An engine tends to do best on its own project's tests.") if stress
                    else ("By area", "Percent of tests that pass, largest areas first. Select a cell to see what that engine fails there."))
            title = SUITE_NAME[s][0].upper() + SUITE_NAME[s][1:] if stress else s
            body = f"""
<header class="hero"><div class="crumb"><a href="{base}index.html">Home</a>/<a href="../">Tests</a>/</div>
<h1>{title}</h1><p class="lede">{esc(SUITE_DESC[s])} <b>{self.n_suite[s]:,} tests</b>.{left}</p></header>
<section><h2>Pass rate by engine</h2><div class="bars">{bars}</div></section>
{cats}<section><h2>{what[0]}</h2><p class="sub">{what[1]}</p>
{self.area_table(s, base)}{self.SCALE % ''}</section>
<section><h2>Tests</h2>{self.LIST}</section>"""
            self.shell(f"tests/{s}/index.html", f"{title} | ComplyECMA", body, "tests",
                       scripts=self.thin_list(base, suite=s, data=["corpus" if stress else "div"]),
                       og_title=f"{title}: pass rates of {len(order)} JavaScript engines",
                       desc=f"{self.n_suite[s]:,} tests. {SUITE_DESC[s]}",
                       card=og.title(title, f"<b>{self.n_suite[s]:,} tests</b>, {len(order)} engines. {esc(SUITE_DESC[s].split('. ')[0].rstrip('.'))}.",
                                     self.og_bars((self.score[i][s] for i in order), 200), 96))
        links = "".join(f'<a href="{s}/">{self.dots(f"{self.n_suite[s]:,}", "js")}<b>{SUITE_NAME[s]}</b>'
                        f'<small>{esc(SUITE_DESC[s])}</small></a>' for s in SUITES)
        self.shell("tests/index.html", "Tests | ComplyECMA", f"""
<header class="hero"><h1>Tests</h1><p class="lede">All {self.n_all:,}. The brighter a light, the more of the {len(self.ids)} engines pass that test.</p></header>
{self.field_box("../")}
<div class="cards wide">{links}</div>
<section><h2>Search every test</h2>{self.LIST}</section>""", "tests",
                   scripts=self.field_js("../") + self.thin_list("../", data=["corpus", "div"]),
                   og_title=f"{self.n_all:,} JavaScript tests, searchable",
                   desc=f"test262 and {len(self.corpus):,} stress tests. See which of {len(self.ids)} engines pass each one.",
                   card=og.title(f"{self.n_all:,} tests",
                                 f"test262 and {len(self.corpus):,} stress tests.<br>See which engines pass each one.",
                                 self.og_wall(200), 110))

    def moved(self):
        """Old addresses lead to the new pages and keep their query."""
        old = dict(MOVED)
        for i in self.ids:
            old.update({f"engine/{i}/tests/{s}/index.html": f"engine/{i}/tests/stress/" for s in RAW["stress"]})
        for a, b in old.items():
            path, to = os.path.join(self.out, a), "../" * a.count("/") + b
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, "w", encoding="utf-8") as f:
                f.write(f'<!doctype html><html lang="en"><meta charset="utf-8"><title>Moved | ComplyECMA</title><meta name="robots" content="noindex">'
                        f'<link rel="canonical" href="{URL}{b}"><script>location.replace("{to}"+location.search)</script>'
                        f'<meta http-equiv="refresh" content="0;url={to}"><p>This page has moved to <a href="{to}">{URL}{b}</a>.</p></html>\n')

    WHY = {
        "WebAssembly or asm.js": "Other specifications.",
        "Mozilla-only language extension": "Features such as toSource, for each and legacy generators, which only old SpiderMonkey had.",
        "SpiderMonkey shell or debugger internals": "Calls functions that exist only in Mozilla's test shell.",
        "V8 / d8 embedder API": "Calls d8 functions or V8 internals.",
        "Duktape-only API": "Uses Duktape's C-facing API or buffer types.",
        "QuickJS std / os modules": "Uses QuickJS's own library modules.",
        "Java interop": "Calls into Java.",
        "Ekuma's own implementation choices": "Ekuma's repository keeps tests of its own limits and stack traces apart from tests of the language.",
        "Host shell or browser behaviour": "Depends on a browser or on command-line options.",
        "Engine-specific stack trace or error text": "ECMAScript specifies which error is thrown, not what it says or how a stack trace looks.",
        "Legacy Function.arguments / Function.caller": "An old extension that ECMAScript leaves out for ordinary functions.",
        "Depends on when garbage is collected": "ECMAScript makes no promise about when objects are collected.",
        "Proposal that is not part of ECMAScript": "May become part of the language later.",
        "Not ECMAScript syntax (V8, JavaScriptCore and Babel all reject it)": "Three independent parsers agree.",
        "Disabled or host-bound upstream": "The project's own runner skips it, or it needs files that were not collected.",
        "Helper file, not a test": "Loaded by tests, checks nothing itself.",
        "No engine outside its own project passes it": "Documents one engine's choices rather than a shared rule.",
        "Exact digits of results ECMAScript leaves approximate": "Math.sin and similar functions may differ in the last digit.",
    }

    def og_wall(self, height):
        """Every engine's test262 strip, best first."""
        return og.strips([self.spec["rate"][i] for i in self.ranking("test262")], self.spec["groups"], height, 2)

    def excluded_page(self):
        by = {}
        for s, d in self.excluded.items():
            for p, v in d.items():
                by.setdefault(v["reason"], []).append((s, p, v.get("detail", "")))
        rows = sorted(by.items(), key=lambda x: -len(x[1]))
        tbl = "".join(
            f'<tr><td><a href="#r{k}">{esc(r)}</a><small>{esc(self.WHY.get(r, ""))}</small></td>'
            f'<td class="r num">{len(v):,}</td></tr>' for k, (r, v) in enumerate(rows))
        lists = "".join(
            f'<details id="r{k}" style="margin-top:14px"><summary>{esc(r)} ({len(v):,})</summary>'
            f'<ul class="paths">' + "".join(
                f'<li><code>{esc(("" if s == "enginetests" else "ekuma/") + p)}</code>'
                + (f' <span class="muted">{esc(d)}</span>' if d else "") + "</li>"
                for s, p, d in sorted(v)) + "</ul></details>"
            for k, (r, v) in enumerate(rows))
        self.shell("tests/excluded/index.html", "Tests left out | ComplyECMA", f"""
<header class="hero"><div class="crumb"><a href="../../index.html">Home</a>/<a href="../">Tests</a>/</div>
<h1>Tests left out</h1><p class="lede"><b>{self.n_excl:,} collected tests</b> do not count, because they check something
other than ECMAScript. The rules are the same for every engine.</p></header>
<section><div class="scroll"><table class="data"><thead><tr><th>Reason</th><th class="r">Tests</th></tr></thead>
<tbody>{tbl}</tbody></table></div>
<p class="note">Rules that look for words in the source can be wrong, so their matches were also run. A test that passed on V8,
JavaScriptCore, QuickJS and Boa stayed in.</p></section>
<section><h2>Every test, by reason</h2>{lists}</section>""", "tests", scripts=(
            "<script>(function(){function o(){var d=document.getElementById(location.hash.slice(1));"
            "if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}}"
            "addEventListener('hashchange',o);o()})()</script>"),
                   og_title=f"{self.n_excl:,} tests left out, and why",
                   desc="Collected tests that check something other than ECMAScript do not count. Each is listed with its reason.",
                   card=og.title(f"{self.n_excl:,} tests left out", "They check something other than ECMAScript.<br>Each is listed with its reason.", self.og_wall(200), 96))

    def license_index(self):
        d = os.path.join(self.out, "licenses")
        if not os.path.isdir(d):
            return
        li = "".join(f'<a href="{esc(f)}"><b>{esc(f)}</b></a>'
                     for f in sorted(os.listdir(d)) if f != "index.html")
        self.shell("licenses/index.html", "License texts | ComplyECMA", f"""
<header class="hero"><h1>License texts</h1><p class="lede">Licenses of the upstream projects whose tests appear here.</p></header>
<div class="cards files">{li}</div>""", desc="Licenses of the upstream projects whose tests appear on ComplyECMA.",
                   card=og.title("License texts", "The upstream projects whose tests appear here.", self.og_wall(200), 96))

    # ----------------------------------------------------------- output --

    def shards(self):
        """{n: text of assets/t/<n>.js}: {key: [source, [[message, engines]…]]}.
        A test is in file fnv1a(key) % SHARDS, key = <suite>:<path>."""
        out = [{} for _ in range(SHARDS)]
        for suite, rows in (("test262", self.t262), (None, self.corpus)):
            for r in rows:
                key = f"{suite or r['suite']}:{r['p']}"
                msgs = {}
                for n, i in enumerate(self.ids):
                    x = self.data[i].get(suite or r["suite"], {}).get(r["p"])
                    if x and x[0] != "pass" and x[2]:
                        msgs.setdefault(x[2], []).append(n)
                h = 0x811c9dc5
                for b in key.encode("utf-8", "replace"):
                    h = (h ^ b) * 0x01000193 & 0xffffffff
                out[h % SHARDS][key] = [(self.code.get(key) or "").strip("\n"),
                                        [[m, e] for m, e in msgs.items()]]
        return {n: f"CE_T({n},{jdump(d)})\n" for n, d in enumerate(out)}

    def build(self):
        files = {
            "browse-corpus.js": "window.BC_CORPUS=" + jdump(self.pack(self.corpus)) + ";\n",
            "browse-div.js": "window.BC_DIV=" + jdump({"rows": [
                [r["p"].removeprefix("test/"), clean_text(r["d"]), r["e"]] for r in self.t262]}) + ";\n",
            "field.js": "window.CE_FIELD=" + jdump(self.field) + ";\n",
            "paths.js": "window.CE_PATHS=" + jdump(self.paths) + ";\n",
            **{n: read(n) for n in ("browse.js", "common.js", "index.js", "site.css", "font-OFL.txt")},
        }
        assets = os.path.join(self.out, "assets")
        os.makedirs(os.path.join(assets, "t"), exist_ok=True)
        h = hashlib.sha256()
        for fn, txt in [*files.items(), *((f"t/{n}.js", t) for n, t in self.shards().items())]:
            b = txt.encode("utf-8", "replace")
            h.update(b)
            with open(os.path.join(assets, fn), "wb") as f:
                f.write(b)
        shutil.copyfile(os.path.join(SITE, "font.woff2"), os.path.join(assets, "font.woff2"))
        self.v = h.hexdigest()[:10]     # cache-buster: HTML and data must match
        self.moved()
        self.index()
        self.cat_pages()
        self.engine_pages()
        self.suite_pages()
        self.method_page()
        self.memory_page()
        self.excluded_page()
        self.license_index()
        print(f"  link previews: {len(self.cards)}, newly drawn: {og.render(os.path.join(self.out, 'og'), self.cards)}")
