"""report_site.py — render the ComplyECMA static site into report/.

gen_report.py aggregates results/raw into plain data and calls build().
Styles and client code live as real files in scripts/site/.

  index.html, cat/<aspect>.html     CSS, JS and test list inline
  engine/, engine/<id>/, tests/, tests/<suite>/, engine/<id>/tests/<suite>/
                                    thin pages sharing assets/
  assets/browse-corpus.js           corpus rows (no test sources)
  assets/browse-div.js              test262 rows
  assets/{browse,common}.js, assets/site.css
  assets/t/<n>.js                   source and error messages of a few tests,
                                    loaded when a test is opened
  og/<page>.png                     link-preview image of every page (og_cards.py)
"""
import datetime
import hashlib
import html
import json
import os
import re
from collections import Counter

import logo
import og_cards as og

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(HERE, "site")

URL = "https://comply-ecma.kumagi.com/"     # link previews need absolute URLs
SUITES = ["test262", "scripts", "enginetests"]
SUITE_TITLE = {"test262": "test262", "scripts": "scripts",
               "enginetests": "enginetests"}
SUITE_DESC = {
    "test262": "The official ECMAScript conformance suite, maintained by TC39.",
    "scripts": "Adversarial and regression scripts from Ekuma's own "
               "testdata. Ekuma is developed against these, so its score "
               "here is expected to be near perfect.",
    "enginetests": "Regression tests collected from the engines' own "
                   "repositories: SpiderMonkey, V8, JerryScript, Duktape, "
                   "go-quickjs, Lumen, GraalJS, Nova, QuickJS-NG, Rhino and V7.",
}
# test262 top-level areas in display order
AREAS = ["language", "built-ins", "intl402", "staging", "annexB", "harness"]
FAILCH = "AETXC"
FEW = 20        # below this many verdicts a cell shows a fraction, not a colour
BIN = 150       # target tests per spectrum bin
SHARDS = 4096   # files in assets/t/; browse.js has the same number

THEME_INIT = ('<script>try{var t=localStorage.getItem("ce-theme");'
              'if(t)document.documentElement.dataset.theme=t}catch(e){}</script>')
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
    hi = " hi" if v >= 65 else ""   # text colour flips here in both themes (site.css)
    return (f'<{tag} class="h{hi}"{attr} style="--v:{v}" data-tip="{tip}">'
            f'{pct(p, t, digits)}</{tag}>')


def area_key(path):
    """test262 path -> the section it belongs to ('language/expressions/class',
    'built-ins/Array')."""
    parts = path.split("/")[1:-1]
    deep = parts[:2] in (["language", "expressions"], ["language", "statements"])
    return "/".join(parts[:3 if deep else 2]) or "?"


def median(xs):
    xs = sorted(xs)
    n = len(xs)
    return (xs[n // 2] if n % 2 else (xs[n // 2 - 1] + xs[n // 2]) / 2) if n else 0


class Site:
    def __init__(self, out, engines, deferred, data, corpus, t262, code, rev,
                 categories, cat_slug, sources, excluded):
        self.out, self.engines, self.deferred = out, engines, deferred
        self.data, self.corpus, self.t262 = data, corpus, t262
        self.code, self.rev, self.sources = code, rev, sources
        self.excluded = excluded
        self.cats = [(c, n, d) for c, n, d in categories
                     if any(r["cat"] == c for r in corpus)]
        self.cat_slug = cat_slug
        self.all_cats = {c: [n, cat_slug[c]] for c, n, _d in categories}
        self.ids = [e["id"] for e in engines]
        self.now = datetime.datetime.now()
        self.n_suite = {"test262": len(t262)}
        for s in SUITES[1:]:
            self.n_suite[s] = sum(1 for r in corpus if r["suite"] == s)

        self.name, self.sub = {}, {}
        for e in engines:
            m = re.match(r"^(.*?)\s*(?:\((.*)\))?$", e["name"])
            self.name[e["id"]] = m.group(1)
            self.sub[e["id"]] = e.get("variant") or m.group(2) or e["family"]
        self.eng_list = [[i, self.name[i]] for i in self.ids]

        self.score = {i: {s: self._score(i, s) for s in SUITES} for i in self.ids}
        # tests whose verdict depends on a $262 hook the engine's shell lacks
        self.unm = {i: {s: sum(x[0] == "unmeasurable" for x in self.data[i].get(s, {}).values())
                        for s in SUITES} for i in self.ids}
        self.ran = {i: {s: self.score[i][s][1] + self.unm[i][s] for s in SUITES} for i in self.ids}
        self.n_excl = sum(len(v) for v in excluded.values())
        self.css, self.common = read("site.css"), read("common.js")
        self.browse = read("browse.js")
        self.cards = {}
        self._areas()
        self._spectrum()
        self._aspects()

    # ------------------------------------------------------ aggregation --

    def _score(self, eid, suite):
        v = [x[0] for x in self.data[eid].get(suite, {}).values()]
        p = v.count("pass")
        return p, p + v.count("fail")

    def _areas(self):
        """{area: {eid: [pass, total]}} per suite, plus test262 top areas."""
        self.top = {i: {a: [0, 0] for a in AREAS} for i in self.ids}
        self.area = {s: {} for s in SUITES}
        self.area_n = {s: Counter() for s in SUITES}
        for r in self.t262:
            self.area_n["test262"][area_key(r["p"])] += 1
        for r in self.corpus:
            self.area_n[r["suite"]][r["p"].split("/")[0]] += 1
        for i in self.ids:
            for s in SUITES:
                for p, (st, *_x) in self.data[i].get(s, {}).items():
                    if st not in ("pass", "fail"):
                        continue
                    k = area_key(p) if s == "test262" else p.split("/")[0]
                    c = self.area[s].setdefault(k, {}).setdefault(i, [0, 0])
                    c[0] += st == "pass"
                    c[1] += 1
                    if s == "test262":
                        t = self.top[i].setdefault(p.split("/")[1], [0, 0])
                        t[0] += st == "pass"
                        t[1] += 1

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

    def _aspects(self):
        """aspect x engine [pass, total], over shared scripts and everything."""
        self.asp = {m: {c: {i: [0, 0] for i in self.ids} for c, *_ in self.cats}
                    for m in ("scripts", "all")}
        self.cat_n = {m: Counter() for m in ("scripts", "all")}
        for r in self.corpus:
            for m in (("scripts", "all") if r["suite"] == "scripts" else ("all",)):
                self.cat_n[m][r["cat"]] += 1
                for i, ch in zip(self.ids, r["e"]):
                    if ch == "P" or ch in FAILCH:
                        c = self.asp[m][r["cat"]][i]
                        c[0] += ch == "P"
                        c[1] += 1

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
        rows = [r["e"][j] for r in sorted((r for r in self.corpus if r["suite"] == suite), key=lambda r: r["p"])]
        n, rate = 120, []
        for b in range(n):
            part = rows[len(rows) * b // n:len(rows) * (b + 1) // n]
            p = part.count("P")
            t = p + sum(c in FAILCH for c in part)
            rate.append(p * 1000 // t if t else 0)
        return og.strips([rate], [["", 0, n]], 128)

    def shell(self, rel, title, body, here="", scripts="", inline=False, *, desc, card, og_title=""):
        base = "../" * rel.count("/")
        css = (f"<style>{self.css}</style>" if inline else
               f'<link rel="stylesheet" href="{base}assets/site.css?v={self.v}">')
        common = (f"<script>{self.common}</script>" if inline else
                  f'<script src="{base}assets/common.js?v={self.v}"></script>')
        nav = "".join(
            f'<a href="{base}{h}"{" aria-current=page" if here == k else ""}>{t}</a>'
            for k, h, t in (("index", "index.html", "Overview"),
                            ("engine", "engine/", "Engines"),
                            ("tests", "tests/", "Tests"),
                            ("cat", "cat/", "Aspects")))
        doc = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>{ICON}
{self.meta(rel, og_title or title.split(" | ")[0], desc, card)}
{THEME_INIT}
{css}</head><body>
<div class="top"><div class="wrap"><a class="brand" href="{base}index.html">{logo.svg()}</a>
<nav aria-label="Site">{nav}</nav>
<button class="theme" type="button" aria-label="Switch between light and dark" title="Light / dark"><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg></button>
</div></div>
<main class="wrap">{body}</main>
<footer class="wrap"><div class="foot">{self.footer(base)}</div></footer>
{common}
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
            row = [SUITES.index(r["suite"]), r["p"], sidx[s], cidx[r["cat"]],
                   clean_desc(r["d"], r["p"]), clean_desc(r["h"], r["p"]), r["e"]]
            out.append(row)
        return {"suites": SUITES, "srcs": srcs, "cats": cats, "rows": out}

    # ----------------------------------------------------------- pieces --

    def elink(self, i, base):
        return f'<a href="{base}engine/{i}/">{esc(self.name[i])}</a>'

    def axis(self):
        w = {"language": 60, "built-ins": 60, "intl402": 48, "staging": 48}
        return '<div class="axis-l" aria-hidden="true">' + "".join(
            f'<span data-w="{w.get(a, 46)}">{esc(a)}</span>'
            for a, *_ in self.spec["groups"]) + "</div>"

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
            td = [f'<td class="r"><b>{pct(*self.score[i]["test262"])}</b>'
                  f'<small>{self.score[i]["test262"][0]:,}</small></td>']
            td += [f'<td class="r">{pct(*self.top[i][a])}</td>' for a in AREAS]
            for s in SUITES[1:]:
                p, t = self.score[i][s]
                if not t:
                    td.append('<td class="r muted">not run</td>')
                    continue
                r, u = self.ran[i][s], self.unm[i][s]
                part = (f"{r:,} of {self.n_suite[s]:,} run" if r < self.n_suite[s] * .999
                        else f"{u:,} not measurable" if u else f"{p:,}")
                shown = f"{p} / {t}" if t < FEW else pct(p, t)
                td.append(f'<td class="r"><a href="{base}engine/{i}/tests/{s}/">'
                          f'{shown}</a><small>{part}</small></td>')
            rows.append(f'<tr><th scope="row">{self.elink(i, base)}'
                        f'<small>{esc(self.sub[i])}</small></th>{"".join(td)}</tr>')
        return (f'<div class="scroll"><table class="data"><thead><tr><th>Engine</th>'
                f'<th class="r">test262</th>{head}<th class="r">scripts</th>'
                f'<th class="r">enginetests</th></tr></thead>'
                f'<tbody>{"".join(rows)}</tbody></table></div>')

    def area_table(self, suite, base, limit=30):
        """Areas (rows, largest first) x engines, every cell a filtered list."""
        eng = [i for i in self.ids if self.score[i][suite][1]]
        head = "".join(f'<th class="rot"><a href="{base}engine/{i}/tests/{suite}/">'
                       f'{esc(self.name[i])}</a></th>' for i in eng)

        def row(a, n):
            # trailing slash: 'Array' must not also match 'ArrayBuffer'
            q = (f"q=test/{a}/" if suite == "test262" else f"q={a}/")
            tds = "".join(
                "<td>" + heat(*self.area[suite][a].get(i, (0, 0)),
                              href=f"{base}engine/{i}/tests/{suite}/?{q}&r=fail&sort=myfails",
                              tip="{} · {}: {:,} of {:,} pass".format(
                                  a, self.name[i], *self.area[suite][a].get(i, (0, 0))))
                + "</td>" for i in eng)
            return (f'<tr><th scope="row"><a href="{base}tests/{suite}/?{q}">{esc(a)}'
                    f'</a></th><td class="num muted"><span>{n:,}</span></td>{tds}</tr>')
        ar = [(a, n) for a, n in self.area_n[suite].most_common() if a in self.area[suite]]
        tbl = ('<div class="scroll"><table class="heat areas"><thead><tr>'
               f'<th>Area</th><th>Tests</th>{head}</tr></thead><tbody>%s</tbody></table></div>')
        h = tbl % "".join(row(a, n) for a, n in ar[:limit])
        if len(ar) > limit:
            h += (f'<details style="margin-top:14px"><summary>Show the other '
                  f'{len(ar) - limit} areas</summary>'
                  + tbl % "".join(row(a, n) for a, n in ar[limit:]) + "</details>")
        return h

    SCALE = ('<div class="scale"><span>0%%</span><i></i><span>100%% of tests pass</span>'
             '%s</div>')

    # ------------------------------------------------------------ index --

    def matrix(self, mode):
        ids = [i for i in self.ids if mode == "all" or self.score[i]["scripts"][1]]
        head = "".join(
            f'<th title="{esc(d)}"><a href="cat/{self.cat_slug[c]}.html">{esc(n)}</a>'
            f'<small>{self.cat_n[mode][c]:,} tests</small></th>'
            for c, n, d in self.cats)
        extra = "&src=ekuma" if mode == "scripts" else ""
        rows = []
        for i in ids:
            tp = sum(self.asp[mode][c][i][0] for c, *_ in self.cats)
            tt = sum(self.asp[mode][c][i][1] for c, *_ in self.cats)
            cells = "".join("<td>" + heat(
                *self.asp[mode][c][i],
                href=f"cat/{self.cat_slug[c]}.html?e={i}{extra}",
                tip="{}, {}: {:,} of {:,} pass".format(
                    self.name[i], n, *self.asp[mode][c][i])) + "</td>"
                for c, n, _d in self.cats)
            rows.append(f'<tr><th scope="row">{self.elink(i, "")}</th>'
                        f'<td class="sum">{heat(tp, tt)}</td>{cells}</tr>')
        return (f'<div data-mx="{mode}"{" hidden" if mode == "all" else ""}>'
                f'<div class="scroll"><table class="heat mx"><thead><tr><th>Engine</th>'
                f'<th>Overall<small>{sum(self.cat_n[mode].values()):,} tests</small></th>'
                f'{head}</tr></thead><tbody>{"".join(rows)}</tbody></table></div></div>')

    def curated(self):
        """Short lists of corpus tests worth opening first. Only shared
        scripts count, and only engines that ran all of them."""
        use = [j for j, i in enumerate(self.ids)
               if self.ran[i]["scripts"] >= self.n_suite["scripts"] * .99]
        rows = []
        for r in self.corpus:
            if r["suite"] != "scripts":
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

    def index(self):
        spec, n = self.spec, len(self.ids)
        rows = []
        for k, i in enumerate(self.ids):
            p, t = self.score[i]["test262"]
            sc = {"all": [p / t, pct(p, t), f"{p:,} of {t:,} pass"]}
            for a in AREAS[:4]:
                q, u = self.top[i][a]
                sc[a] = [q / u if u else 0, pct(q, u), f"{a}: {q:,} of {u:,} pass"]
            rows.append(
                f'<li class="row" data-s="{esc(jdump(sc))}"><span class="rk num">{k + 1}</span>'
                f'<span class="nm">{self.elink(i, "")}<small>{esc(self.sub[i])}</small></span>'
                f'<span class="pc num" data-tip="{p:,} of {t:,} pass">{pct(p, t)}</span>'
                f'<canvas class="spec" data-e="{i}" data-name="{esc(self.name[i])}" role="img" '
                f'aria-label="{esc(self.name[i])}: {pct(p, t)} of test262, by section"></canvas></li>')
        sorts = "".join(
            f'<button type="button" data-sort="{k}" aria-pressed="{str(k == "all").lower()}">{l}</button>'
            for k, l in [("all", "Overall")] + [(a, a) for a in AREAS[:4]])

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

        unrun = [self.name[i] for i in self.ids if not self.score[i]["scripts"][1]]
        short = [i for i in self.ids if 0 < self.ran[i]["scripts"] < self.n_suite["scripts"] * .99]
        gaps = ""
        if unrun:
            gaps += f" {', '.join(unrun)} has no scripts run yet."
        for i in short:
            gaps += f" {self.name[i]} has run only {self.ran[i]['scripts']} of them."

        cats = "".join(
            f'<a href="cat/{self.cat_slug[c]}.html"><b>{esc(nm)}</b>'
            f'<span class="num">{self.cat_n["all"][c]:,}</span><small>{esc(d)}</small></a>'
            for c, nm, d in self.cats)
        srcs = "".join(
            f'<tr><td>{esc(s)}</td><td><a href="licenses/{esc(lf)}">{esc(l)}</a></td>'
            f'<td><code>{esc(rv[:12])}</code></td><td class="r">{k:,}</td></tr>'
            for s, l, rv, k, lf in self.sources)
        defer = "".join(f'<tr><td><b>{esc(e["name"])}</b></td><td class="muted">'
                        f'{esc(e.get("note", ""))}</td></tr>' for e in self.deferred)
        body = f"""
<header class="hero"><h1>How much of ECMAScript does each engine get right?</h1>
<p class="lede"><b>{n} JavaScript engines</b>, from V8 to tiny embedded interpreters, run against
<b>{self.n_suite['test262']:,} test262 conformance tests</b> and
<b>{len(self.corpus):,} pathological scripts</b> written to break them.</p></header>

<section id="test262" style="border:0;padding-top:0"><div class="shead"><div><h2>test262, section by section</h2>
<p>Each strip is the whole suite in path order, about {BIN} tests per line. Solid colour means passing; a
faded band is a part of the language the engine is missing. Strips line up, so you can read straight down.</p></div>
<div class="seg" role="group" aria-label="Rank engines by">{sorts}</div></div>
<div class="board board-wrap" id="board"><div class="axis">{self.axis()}</div>
<ol>{''.join(rows)}</ol></div>
{self.SCALE % '<span>Hover a strip to see which section it is.</span>'}</section>

<section id="pathological"><div class="shead"><div><h2>Pathological JavaScript, by what it stresses</h2>
<p>Pass rate per aspect. Select a cell to see the tests behind it. Cells with fewer than {FEW} results
show a plain count, since a percentage would mean little.</p></div>
<div class="seg" role="group" aria-label="Tests to compare">
<button type="button" data-matrix="scripts" aria-pressed="true">{self.n_suite['scripts']:,} scripts</button>
<button type="button" data-matrix="all" aria-pressed="false">All {len(self.corpus):,} tests</button></div></div>
{self.matrix('scripts')}{self.matrix('all')}
{self.SCALE % ''}
<p class="note" data-mx="scripts">These scripts come from Ekuma's own repository, which is why Ekuma passes them all.{esc(gaps)}</p>
<p class="note" data-mx="all" hidden>Adds regression tests from eight engine projects. An engine tends to do best on the ones from its own project.</p>
</section>

<section id="notable"><div class="shead"><div><h2>Tests worth opening</h2>
<p>Select a test to read its source and see who passes.</p></div>
<div class="seg" role="group" aria-label="Choose a list">{tabs}</div></div>
<div id="list"></div>
<p style="margin-top:18px"><a href="tests/">Search and filter all {self.n_suite['test262'] + len(self.corpus):,} tests</a></p></section>

<section id="aspects"><div class="shead"><div><h2>Read the tests by aspect</h2>
<p>Every pathological test with its full source.</p></div></div><div class="links">{cats}</div></section>

<section id="scores"><div class="shead"><div><h2>All scores</h2>
<p>Share of tests passed, and how much of each suite has been run.</p></div></div>{self.scores_table('')}</section>

<section id="method"><div class="two"><div><h2>How it was measured</h2>
<p style="margin-top:14px"><b>Only the language counts.</b> {self.n_excl:,} collected tests are left out because they check something
ECMAScript does not define, such as shell functions, WebAssembly or the wording of error messages.
<a href="tests/excluded/">See each one and why</a>.</p>
<p style="margin-top:12px"><b>The same harness for everyone.</b> Regression tests expect the shell of the engine they were written for. Here they load
their project's own helper files plus one shared replacement for shell functions, written in ES5 so that older engines can load it too.</p>
<p style="margin-top:12px">Most engines run through test262-harness and eshost. Ekuma uses its own runner with the expected-failure list
emptied, so its failures are reported raw.</p>
<p style="margin-top:12px">test262 files run twice, in sloppy and strict mode, and pass only if both runs pass. Regression tests run once,
in the mode their project runs them in.</p>
<p style="margin-top:12px"><b>Not measurable is not a failure.</b> Some tests need a hook such as <code>$262.createRealm</code>, which not every
engine's shell offers. Those results are shown as not measurable and do not count towards the score.</p></div>
<div><h2>Not measured</h2><table class="data" style="margin-top:8px"><tbody>{defer}</tbody></table></div></div></section>

<section id="sources"><div class="shead"><div><h2>Sources and licenses</h2>
<p>Each test file keeps its upstream copyright and license header.</p></div></div>
<div class="scroll"><table class="data"><thead><tr><th>Upstream suite</th><th>License</th><th>Revision</th>
<th class="r">Tests</th></tr></thead><tbody>{srcs}</tbody></table></div></section>"""
        cfg = self.page_cfg("", rows=self.pack(picked), lists=lists)
        self.shell("index.html", "ComplyECMA: how much of ECMAScript each engine gets right",
                   body, "index", inline=True, scripts=(
                       f"<script>window.SPECTRUM={jdump(spec)};window.PAGE={jdump(cfg)}</script>"
                       f"<script>{self.browse}</script><script>{read('index.js')}</script>"),
                   og_title="How much of ECMAScript does each engine get right?",
                   desc=f"{len(self.ids)} JavaScript engines, from V8 to tiny embedded interpreters, run against {self.n_suite['test262']:,} "
                        f"test262 conformance tests and {len(self.corpus):,} pathological scripts.",
                   card=og.title("How much of ECMAScript does each engine get right?", "", self.og_wall(262), 74))

    # ------------------------------------------------------- cat pages --

    def cat_pages(self):
        for c, name, desc in self.cats:
            rows = [r for r in self.corpus if r["cat"] == c]
            src = Counter(r["srcn"] for r in rows).most_common()
            lic = sorted({r["lic"] for r in rows if r["lic"]})
            body = f"""
<header class="hero"><div class="crumb"><a href="../index.html">Overview</a>/<a href="./">Aspects</a>/</div>
<h1>{esc(name)}</h1><p class="lede">{esc(desc)} <b>{len(rows):,} tests</b>, sources included.</p></header>
{self.LIST}
<section style="margin-top:40px"><h3>Where these tests come from</h3>
<p class="muted" style="margin-top:8px">{', '.join(f'{esc(s)} ({k:,})' for s, k in src)}.
Licenses: {esc(', '.join(lic) or 'see overview')}.</p></section>"""
            cfg = self.page_cfg("../", rows=self.pack(rows))
            self.shell(f"cat/{self.cat_slug[c]}.html", f"{name} tests | ComplyECMA", body,
                       "cat", inline=True, desc=f"{len(rows):,} pathological JavaScript tests, with source, run on {len(self.ids)} engines. {desc}",
                       og_title=f"{name}: pathological JavaScript tests",
                       card=og.title(name, f"<b>{len(rows):,} tests</b>, {len(self.ids)} engines. {esc(desc)}",
                                     self.og_bars(self.asp["all"][c].values(), 190)), scripts=(
                           f"<script>window.PAGE={jdump(cfg)}</script>"
                           f"<script>{self.browse}</script>"))
        links = "".join(
            f'<a href="{self.cat_slug[c]}.html"><b>{esc(nm)}</b>'
            f'<span class="num">{self.cat_n["all"][c]:,}</span><small>{esc(d)}</small></a>'
            for c, nm, d in self.cats)
        self.shell("cat/index.html", "Aspects | ComplyECMA", f"""
<header class="hero"><h1>Pathological tests by aspect</h1>
<p class="lede">{len(self.corpus):,} tests sorted by what they stress, whichever repository they came from.</p></header>
<div class="links">{links}</div>""", "cat", og_title="Pathological JavaScript, by aspect",
                   desc=f"{len(self.corpus):,} tests sorted by what they stress: " + ", ".join(n for _c, n, _d in self.cats) + ".",
                   card=og.title("Pathological tests by aspect", f"<b>{len(self.corpus):,} tests</b> sorted by what they stress",
                                 og.strips([[a[c][i][0] * 1000 // a[c][i][1] if a[c][i][1] else 0 for c, *_ in self.cats]
                                            for a in [self.asp["all"]] for i in self.ids],
                                           [[c, k, 1] for k, (c, *_x) in enumerate(self.cats)], 270, 3), 68))

    # ---------------------------------------------------- engine pages --

    def specfig(self, i):
        s = {**self.spec, "rate": {i: self.spec["rate"][i]}}
        h = (f'<div class="board-wrap specfig" id="spec">{self.axis()}'
             f'<b>{esc(self.name[i])}</b><canvas class="spec big" data-e="{i}" '
             f'data-name="{esc(self.name[i])}" role="img" aria-label="Pass rate by test262 section"></canvas>'
             '<span>Median of all</span><canvas class="spec" role="img" '
             'aria-label="Median pass rate of all engines by section"></canvas></div>')
        return h, (f"<script>CE.spectra({jdump(s)},document.getElementById('spec'))</script>")

    def gaps(self, i, suite, base, k=12):
        """Areas with the most failures; tick marks the median engine."""
        ar = [(a, v[i]) for a, v in self.area[suite].items()
              if i in v and v[i][1] > v[i][0]]
        ar.sort(key=lambda x: x[1][0] - x[1][1])
        out = []
        for a, (p, t) in ar[:k]:
            med = median([q / u * 100 for q, u in self.area[suite][a].values() if u])
            q = f"test/{a}/" if suite == "test262" else f"{a}/"
            out.append(self.bar(a, p, t, f"{base}engine/{i}/tests/{suite}/?q={q}&r=fail",
                                med, f"{t - p:,} failing", mono=True))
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
            return {"og_title": f"{name} on {suite}", "desc": f"{suite} has not been run on {name} yet. {conf}.",
                    "card": og.title(f"{name} on {suite}", f"Not run yet. <b>{esc(conf)}</b>.",
                                     self.og_strip(i, "test262") if t262 else "")}
        if suite != "test262":
            side = f"<b>{pct(p262, t262)}</b>on test262" if t262 else ""
            return {"og_title": f"{name} passes {pct(p, t)} of the {suite} suite",
                    "desc": f"{p:,} of {t:,} tests pass. {conf}. {SUITE_DESC[suite]}",
                    "card": og.score(name, f"{suite} suite", pct(p, t), side, self.og_strip(i, suite))}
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

    def versions(self):
        rows = "".join(f'<tr><th scope="row"><a href="{e["id"]}/">{esc(self.name[e["id"]])}</a></th><td>{self.version(e)}</td></tr>'
                       for e in self.engines if e.get("version"))
        rev = f', on <a href="https://github.com/tc39/test262/commit/{self.rev}" rel="noopener">test262 {self.rev[:7]}</a>' if self.rev else ""
        return (f'<section id="versions"><div class="shead"><div><h2>Versions measured</h2><p>Every score on this site comes from these builds{rev}. '
                f'Where a commit is given, the engine was built from it.</p></div></div><div class="vers"><table>{rows}</table></div></section>')

    def engine_pages(self):
        rank = {s: self.ranking(s) for s in SUITES}
        for e in self.engines:
            i, base = e["id"], "../../"
            facts = []
            for s in SUITES:
                p, t = self.score[i][s]
                if not t:
                    facts.append(f'<div><dt>{s}</dt><dd class="muted">–<small>not run</small></dd></div>')
                    continue
                u = self.unm[i][s]
                cov = (f", {u:,} not measurable" if u else "") if self.ran[i][s] >= self.n_suite[s] * .999 \
                    else f", {self.n_suite[s]:,} in suite"
                rk = (f'<small>#{rank[s].index(i) + 1} of {len(rank[s])}</small>'
                      if s == "test262" else "")
                facts.append(f'<div><dt><a href="tests/{s}/">{s}</a></dt><dd class="num">'
                             f'{pct(p, t) if t >= FEW else f"{p} / {t}"}<small>{p:,} of {t:,}{cov}</small>{rk}</dd></div>')
            notes = []
            if e.get("variant_note"):
                notes.append(esc(e["variant_note"]))
            fig, figjs = self.specfig(i)
            asp = []
            for c, n, _d in self.cats:
                p, t = self.asp["all"][c][i]
                if t:
                    asp.append(self.bar(n, p, t, f"{base}cat/{self.cat_slug[c]}.html?e={i}&r=fail",
                                        note=f"{p:,} of {t:,}"))
            body = f"""
<header class="hero"><div class="crumb"><a href="{base}index.html">Overview</a>/<a href="../">Engines</a>/</div>
<h1>{esc(self.name[i])}</h1>{self.ident(e)}
<dl class="facts">{''.join(facts)}</dl>
{''.join(f'<p class="note">{n}</p>' for n in notes)}</header>
<section><div class="shead"><div><h2>test262, section by section</h2>
<p>Solid colour means passing. Where this strip fades but the median stays solid, most engines have something this one lacks.</p></div></div>
{fig}{self.SCALE % ''}</section>
<section><div class="two"><div><h3>Where test262 failures concentrate</h3><div class="bars">{self.gaps(i, 'test262', base)}</div>
{self.KEY % 'share passing'}</div>
<div><h3>Pathological tests by aspect</h3><div class="bars">{''.join(asp) or '<p class="muted">No results yet.</p>'}</div></div></div></section>
<section><div class="shead"><div><h2>Every test</h2></div></div>{self.LIST}</section>"""
            self.shell(f"engine/{i}/index.html", f"{self.name[i]} | ComplyECMA", body, "engine",
                       scripts=figjs + self.thin_list(base, focus=i, data=["corpus", "div"]),
                       **self.og_engine(i, "test262", rank))

            for s in SUITES:
                base = "../../../../"
                p, t = self.score[i][s]
                other = "".join(
                    f'<a href="../{x}/"{" aria-current=page" if x == s else ""}>{x}</a> ' for x in SUITES if x != s)
                if t:
                    pos = (f"#{rank[s].index(i) + 1} of {len(rank[s])} engines. " if s == "test262" else "")
                    u = self.unm[i][s]
                    cov = (f" Another {u:,} could not be measured because the engine's shell lacks a test hook." if u else "")
                    if self.ran[i][s] < self.n_suite[s] * .999:
                        cov += f" The suite has {self.n_suite[s]:,} tests; the rest have not been run on this engine."
                    lede = f"<b>{pct(p, t) if t >= FEW else f'{p} / {t}'}</b> of tests pass: {p:,} of {t:,}. {pos}{cov}"
                else:
                    lede = "This suite has not been run on this engine yet."
                fig, figjs, mid = "", "", ""
                if s == "test262":
                    fig, figjs = self.specfig(i)
                    fig = f"<section>{fig}{self.SCALE % ''}</section>"
                g = self.gaps(i, s, base, 16) if t else ""
                if g:
                    mid = (f'<section><h3 style="margin-bottom:10px">Where failures concentrate</h3>'
                           f'<div class="bars">{g}</div>{self.KEY % "share passing"}</section>')
                body = f"""
<header class="hero"><div class="crumb"><a href="{base}index.html">Overview</a>/<a href="{base}engine/">Engines</a>/<a href="../../">{esc(self.name[i])}</a>/</div>
<h1>{esc(self.name[i])} on {s}</h1><p class="lede">{lede}</p>
<p class="muted" style="margin-top:12px;font-size:14px">Other suites: {other} · <a href="{base}tests/{s}/">all engines on {s}</a></p></header>
{fig}{mid}<section><div class="shead"><h2>Tests</h2></div>{self.LIST}</section>"""
                self.shell(f"engine/{i}/tests/{s}/index.html", f"{self.name[i]} on {s} | ComplyECMA",
                           body, "engine", scripts=figjs + self.thin_list(
                               base, focus=i, suite=s, data=["div" if s == "test262" else "corpus"]),
                           **self.og_engine(i, s, rank, sub=True))

        self.shell("engine/index.html", "Engines | ComplyECMA", f"""
<header class="hero"><h1>Engines</h1><p class="lede">{len(self.ids)} engines, ordered by test262 pass rate.
Columns between test262 and scripts split test262 by top-level directory.</p></header>
{self.scores_table('../')}{self.versions()}""", "engine", og_title="JavaScript engines by test262 pass rate",
                   desc="Conformance scores of " + ", ".join(self.name[i] for i in rank["test262"]) + ".",
                   card=og.title(f"{len(self.ids)} JavaScript engines, ranked", "", og.board(
                       [(self.name[i], pct(*self.score[i]["test262"])) for i in rank["test262"][:12]], 6), 60))

    # ----------------------------------------------------- suite pages --

    def suite_pages(self):
        base = "../../"
        for s in SUITES:
            order = sorted((i for i in self.ids if self.score[i][s][1]),
                           key=lambda i: (self.score[i][s][1] < FEW,
                                          -self.score[i][s][0] / self.score[i][s][1]))
            bars = "".join(self.bar(
                self.name[i], *self.score[i][s], f"{base}engine/{i}/tests/{s}/",
                note="{:,} of {:,}".format(*self.score[i][s])) for i in order)
            uneven = any(self.ran[i][s] < self.n_suite[s] * .999 for i in order)
            note = ('<p class="note">Engines ran different numbers of these tests, so the rates are not '
                    'directly comparable. Check the count beside each bar.</p>' if uneven else "")
            ex = len(self.excluded.get(s, {}))
            left = (f' <a href="{base}tests/excluded/">{ex:,} more were left out</a> because they do not test the language.'
                    if ex else "")
            body = f"""
<header class="hero"><div class="crumb"><a href="{base}index.html">Overview</a>/<a href="../">Tests</a>/</div>
<h1>{s}</h1><p class="lede">{esc(SUITE_DESC[s])} <b>{self.n_suite[s]:,} tests</b>.{left}</p></header>
<section><h2 style="margin-bottom:16px">Pass rate by engine</h2><div class="bars">{bars}</div>{note}</section>
<section><div class="shead"><div><h2>By area</h2><p>Largest areas first. Select a cell to see what that engine fails there.</p></div></div>
{self.area_table(s, base)}{self.SCALE % ''}</section>
<section><div class="shead"><h2>Tests</h2></div>{self.LIST}</section>"""
            self.shell(f"tests/{s}/index.html", f"{s} | ComplyECMA", body, "tests",
                       scripts=self.thin_list(base, suite=s,
                                              data=["div" if s == "test262" else "corpus"]),
                       og_title=f"{s}: pass rates of {len(order)} JavaScript engines",
                       desc=f"{self.n_suite[s]:,} tests. {SUITE_DESC[s]}",
                       card=og.title(s, f"<b>{self.n_suite[s]:,} tests</b>, {len(order)} engines. {esc(SUITE_DESC[s].split('. ')[0].rstrip('.'))}.",
                                     self.og_bars((self.score[i][s] for i in order), 200), 96))
        links = "".join(f'<a href="{s}/"><b>{s}</b><span class="num">{self.n_suite[s]:,}</span>'
                        f'<small>{esc(SUITE_DESC[s])}</small></a>' for s in SUITES)
        self.shell("tests/index.html", "Tests | ComplyECMA", f"""
<header class="hero"><h1>Tests</h1><p class="lede">Three suites, {self.n_suite['test262'] + len(self.corpus):,} tests.
Open a suite, or search all of them below.</p></header>
<div class="links">{links}</div>
<section style="margin-top:40px"><div class="shead"><h2>All suites</h2></div>{self.LIST}</section>""", "tests",
                   scripts=self.thin_list("../", data=["corpus", "div"]),
                   og_title=f"{self.n_suite['test262'] + len(self.corpus):,} JavaScript tests, searchable",
                   desc=f"test262 and {len(self.corpus):,} pathological scripts. See which of {len(self.ids)} engines pass each one.",
                   card=og.title(f"{self.n_suite['test262'] + len(self.corpus):,} tests",
                                 f"test262 and {len(self.corpus):,} pathological scripts.<br>See which engines pass each one.",
                                 self.og_wall(200), 110))

    WHY = {
        "WebAssembly or asm.js": "Other specifications.",
        "Mozilla-only language extension": "Features such as toSource, for each and legacy generators, which only old SpiderMonkey had.",
        "SpiderMonkey shell or debugger internals": "Calls functions that exist only in Mozilla's test shell.",
        "V8 / d8 embedder API": "Calls d8 functions or V8 internals.",
        "Duktape-only API": "Uses Duktape's C-facing API or buffer types.",
        "QuickJS std / os modules": "Uses QuickJS's own library modules.",
        "Java interop": "Calls into Java.",
        "Ekuma's own implementation choices": "Ekuma's repository keeps its own limits, stack traces and messages apart from tests of the language.",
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
                f'<li><code>{esc(("" if s == "enginetests" else s + "/") + p)}</code>'
                + (f' <span class="muted">{esc(d)}</span>' if d else "") + "</li>"
                for s, p, d in sorted(v)) + "</ul></details>"
            for k, (r, v) in enumerate(rows))
        self.shell("tests/excluded/index.html", "Tests left out | ComplyECMA", f"""
<header class="hero"><div class="crumb"><a href="../../index.html">Overview</a>/<a href="../">Tests</a>/</div>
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
<div class="links">{li}</div>""", desc="Licenses of the upstream projects whose tests appear on ComplyECMA.",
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
        cats = list(self.all_cats)
        cidx = {c: i for i, c in enumerate(cats)}
        files = {
            "browse-corpus.js": "window.BC_CORPUS=" + jdump(self.pack(self.corpus)) + ";\n",
            "browse-div.js": "window.BC_DIV=" + jdump({"cats": cats, "rows": [
                [r["p"].removeprefix("test/"), cidx[r["cat"]], clean_text(r["d"]), r["e"]]
                for r in self.t262]}) + ";\n",
            "browse.js": self.browse, "common.js": self.common, "site.css": self.css,
        }
        h = hashlib.sha256()
        os.makedirs(os.path.join(self.out, "assets"), exist_ok=True)
        for fn, txt in files.items():
            b = txt.encode("utf-8", "replace")
            h.update(b)
            with open(os.path.join(self.out, "assets", fn), "wb") as f:
                f.write(b)
        os.makedirs(os.path.join(self.out, "assets", "t"), exist_ok=True)
        for n, txt in self.shards().items():
            b = txt.encode("utf-8", "replace")
            h.update(b)
            with open(os.path.join(self.out, "assets", "t", f"{n}.js"), "wb") as f:
                f.write(b)
        self.v = h.hexdigest()[:10]     # cache-buster: HTML and data must match
        self.index()
        self.cat_pages()
        self.engine_pages()
        self.suite_pages()
        self.excluded_page()
        self.license_index()
        print(f"  link previews: {len(self.cards)}, newly drawn: {og.render(os.path.join(self.out, 'og'), self.cards)}")
