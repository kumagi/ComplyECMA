"""og_cards.py — the 1200x630 link-preview images (Open Graph) of the site.

report_site.py describes one card per page; render() draws them with headless
Chrome, many to a screenshot, and keeps every finished image in
results/og-cache/ under the hash of its markup, so only changed cards are drawn.
"""
import hashlib
import html
import os
import shutil
import subprocess
import tempfile

import logo

W, H = 1200, 630
BATCH = 12                      # cards per screenshot (Chrome stops at 16384 px)
CACHE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "results", "og-cache")
CHROMES = ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser")

CSS = """
*{box-sizing:border-box;margin:0}
body{width:1200px;background:#0e1015;font-family:"Noto Sans","Noto Sans CJK JP",system-ui,sans-serif;color:#f3f4f8}
.card{position:relative;width:1200px;height:630px;overflow:hidden;background:#0e1015;padding:52px 64px}
.logo{height:70px}
.logo svg{position:static;display:block;height:70px}
.tag{position:absolute;right:64px;top:62px;font-size:32px;line-height:1.3;color:#a3a9ba}
.name{font-weight:800;letter-spacing:-.03em;line-height:1.05;white-space:nowrap}
.big{font-weight:900;letter-spacing:-.04em;line-height:.8;white-space:nowrap;font-size:236px}
.big small{font-size:.56em;letter-spacing:-.02em;margin-left:.08em;color:#5fd08a}
.row{position:absolute;left:64px;right:64px;display:flex;align-items:flex-end;justify-content:space-between;gap:40px}
.side{font-size:34px;line-height:1.35;color:#a3a9ba;text-align:right;white-space:nowrap}
.side b{display:block;color:#f3f4f8;font-size:54px;line-height:1.15;font-weight:800;letter-spacing:-.02em}
svg{position:absolute;left:0;bottom:0;display:block}
h1{font-weight:800;letter-spacing:-.035em;line-height:1.1}
p{color:#b9bece;font-size:34px;line-height:1.4}
p b{color:#f3f4f8}
.bars{position:absolute;left:64px;right:64px;bottom:0;display:flex;align-items:flex-end;gap:10px}
.bars i{flex:1;border-radius:6px 6px 0 0;background:#5fd08a;min-height:4px}
.board{position:absolute;left:64px;right:64px;top:248px;display:grid;grid-auto-flow:column;column-gap:56px}
.board div{display:flex;justify-content:space-between;font-size:33px;line-height:1.25;border-bottom:1px solid #272b37;padding:7px 0}
.board b{font-weight:800}
"""


def esc(s):
    return html.escape(str(s))


def _heat(v):
    """0..1000 on the site's dark heat scale."""
    a, b = (0x1F, 0x2B, 0x25), (0x86, 0xE2, 0xA6)
    return "#%02x%02x%02x" % tuple(round(x + (y - x) * v / 1000) for x, y in zip(a, b))


def strips(rows, groups, height, gap=5):
    """Full-bleed pass-rate strips, one per row of 0..1000 values."""
    n, cut = len(rows[0]), 8
    unit = (W - cut * (len(groups) - 1)) / n
    h = (height - gap * (len(rows) - 1)) / len(rows)
    out = []
    for r, row in enumerate(rows):
        y = r * (h + gap)
        for g, (_a, start, k) in enumerate(groups):
            b = start
            while b < start + k:            # merge equal neighbours
                e = b
                while e < start + k and row[e] == row[b]:
                    e += 1
                x = b * unit + g * cut
                out.append(f'<rect x="{x:.2f}" y="{y:.2f}" width="{(e - b) * unit + (.4 if e < start + k else 0):.2f}" '
                           f'height="{h:.2f}" fill="{_heat(row[b])}"/>')
                b = e
    return (f'<svg width="{W}" height="{height}" viewBox="0 0 {W} {height}" '
            f'shape-rendering="crispEdges">{"".join(out)}</svg>')


def _fit(text, size, width):
    """Font size that keeps one line of bold text inside width."""
    return min(size, int(width / (0.60 * max(len(text), 1))))


LOGO = f'<div class="logo">{logo.svg("#5fd08a")}</div>'


def score(name, tag, pct, side, svg):
    """An engine page: the pass rate is the picture."""
    num = pct[:-1] if pct.endswith("%") else pct
    unit = "<small>%</small>" if pct.endswith("%") else ""
    size = {True: 236, False: 190}[len(num) <= 4]
    return (f'{LOGO}<div class="tag">{esc(tag)}</div>'
            f'<div class="name" style="margin-top:36px;font-size:{_fit(name, 76, 1050)}px">{esc(name)}</div>'
            f'<div class="row" style="bottom:176px"><div class="big" style="font-size:{size}px">{esc(num)}{unit}</div>'
            f'<div class="side">{side}</div></div>{svg}')


def title(head, text, picture="", size=74):
    return (f'{LOGO}<h1 style="margin-top:44px;font-size:{size}px">{esc(head)}</h1>'
            f'<p style="margin-top:18px;max-width:1000px">{text}</p>{picture}')


def bars(values, height):
    return ('<div class="bars" style="height:%dpx">' % height
            + "".join(f'<i style="height:{v * 100:.1f}%"></i>' for v in values) + "</div>")


def board(items, rows):
    return (f'<div class="board" style="grid-template-rows:repeat({rows},auto)">'
            + "".join(f"<div><span>{esc(a)}</span><b>{esc(b)}</b></div>" for a, b in items) + "</div>")


def key(card):
    return hashlib.sha256((CSS + card).encode()).hexdigest()[:12]


def render(out, cards):
    """cards: {file name: markup}. Writes <out>/<file name> for each."""
    from PIL import Image
    os.makedirs(CACHE, exist_ok=True)
    cached = {f: os.path.join(CACHE, key(c) + ".png") for f, c in cards.items()}
    todo = [f for f in cards if not os.path.exists(cached[f])]
    chrome = next(filter(None, map(shutil.which, CHROMES)), None)
    if todo and not chrome:
        raise SystemExit("og_cards.py needs Chrome or Chromium to draw the link previews")
    for k in range(0, len(todo), BATCH):
        part = todo[k:k + BATCH]
        with tempfile.TemporaryDirectory() as tmp:
            src, shot = os.path.join(tmp, "sheet.html"), os.path.join(tmp, "sheet.png")
            with open(src, "w", encoding="utf-8") as f:
                f.write(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style>'
                        + "".join(f'<div class="card">{cards[c]}</div>' for c in part))
            subprocess.run([chrome, "--headless", "--no-sandbox", "--disable-gpu", "--hide-scrollbars",
                            "--force-device-scale-factor=1", f"--user-data-dir={tmp}/profile",
                            f"--window-size={W},{H * len(part)}", f"--screenshot={shot}", "file://" + src],
                           check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=120)
            sheet = Image.open(shot).convert("RGB")
            assert sheet.size == (W, H * len(part)), sheet.size
            for j, c in enumerate(part):
                im = sheet.crop((0, H * j, W, H * (j + 1)))
                im.quantize(128, dither=Image.Dither.NONE).save(cached[c], optimize=True)
    shutil.rmtree(out, ignore_errors=True)
    os.makedirs(out)
    for f, p in cached.items():
        shutil.copyfile(p, os.path.join(out, f))
    for f in set(os.listdir(CACHE)) - {os.path.basename(p) for p in cached.values()}:
        os.remove(os.path.join(CACHE, f))
    return len(todo)
