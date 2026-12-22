/* ComplyECMA shared runtime: tooltip, dot-matrix text and the field of lights. */
window.CE = (function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = n => n.toLocaleString("en-US");

  /* ---- tooltip: any element with data-tip, or tip(html, x, y) ---- */
  const el = document.createElement("div");
  el.id = "tip"; el.setAttribute("role", "status");
  document.body.appendChild(el);
  function tip(html, x, y) {
    if (!html) { el.style.display = "none"; return; }
    if (el._h !== html) { el.innerHTML = html; el._h = html; }
    el.style.display = "block";
    const w = el.offsetWidth, h = el.offsetHeight;
    el.style.left = Math.max(8, Math.min(x + 14, innerWidth - w - 8)) + "px";
    el.style.top = (y + 18 + h > innerHeight ? y - h - 12 : y + 18) + "px";
  }
  document.addEventListener("pointermove", e => {
    if (e.target.closest(".field canvas")) return;
    const t = e.target.closest("[data-tip]");
    tip(t && esc(t.dataset.tip), e.clientX, e.clientY);
  });
  addEventListener("scroll", () => tip(), { passive: true });

  /* ---- dot-matrix text: 5 x 7 glyphs, rows as base-32 digits ---- */
  const GLYPH = { A: "ehhvhhh", B: "uhhuhhu", C: "ehggghe", D: "uhhhhhu", E: "vgguggv", F: "vgguggg", G: "ehgnhhf", H: "hhhvhhh", I: "v44444v", J: "72222ic", K: "hikokih", L: "ggggggv", M: "hrllhhh", N: "hhpljhh", O: "ehhhhhe", P: "uhhuggg", Q: "ehhhlid", R: "uhhukih", S: "fgge11u", T: "v444444", U: "hhhhhhe", V: "hhhhha4", W: "hhhllla", X: "hha4ahh", Y: "hha4444", Z: "v1248gv", 0: "ehjlphe", 1: "4c4444e", 2: "eh1248v", 3: "v2421he", 4: "26aiv22", 5: "vgu11he", 6: "68guhhe", 7: "v124888", 8: "ehhehhe", 9: "ehhf12c", "%": "op248j3", ".": "00000cc", ",": "0000448", "-": "000v000" };
  function dots(node, text) {
    if (text == null) text = node.dataset.text || node.textContent;
    node.dataset.text = text;
    const t = [...text.toUpperCase()], s = 14, c = document.createElement("canvas");
    // full stops and commas are narrow
    const wide = t.map(h => h === "." || h === "," ? 3 : GLYPH[h] ? 6 : 4), cols = wide.reduce((a, b) => a + b, -1);
    c.width = cols * s; c.height = 7 * s;
    c.style.setProperty("--cols", cols); c.setAttribute("aria-hidden", "true");
    node.innerHTML = '<span class="vh"></span>';
    node.firstChild.textContent = text;
    node.appendChild(c);
    const g = c.getContext("2d");
    g.fillStyle = getComputedStyle(node).color;
    let x = 0;
    t.forEach((h, i) => {
      const rows = GLYPH[h] || "0000000", off = wide[i] === 3 ? 1 : 0;
      for (let y = 0; y < 7; y++) for (let b = 0, v = parseInt(rows[y], 32); b < 5; b++)
        if (v >> (4 - b) & 1) g.fillRect((x + b - off) * s, y * s, s - 3, s - 3);
      x += wide[i];
    });
  }
  document.querySelectorAll(".dots").forEach(n => dots(n));

  /* ---- the field: every test one light, grouped, top to bottom then right ----
     CE_FIELD = {groups: [[label, name, suite, tests, category]], ids, names, v: {id: base64}},
     two bits a test: 0 fail, 1 pass, 2 no verdict (report_site.py, _field) */
  const YES = [247, 223, 30], NO = [42, 38, 84], NONE = [24, 22, 54], OTHER = [63, 224, 245], BOTH = [122, 116, 168];
  const GAP = 26, bits = {};
  let F = null;
  function verdicts(id) {
    F = F || window.CE_FIELD;
    return bits[id] = bits[id] || Uint8Array.from(atob(F.v[id]), c => c.charCodeAt(0));
  }
  const at = (b, k) => b[k >> 2] >> (k % 4 * 2) & 3;
  function rows(groups, cols) {         // fewest rows that let every group fit side by side
    let r = Math.max(1, Math.ceil(groups.reduce((a, g) => a + g[3], 0) / (cols - 2 * (groups.length - 1))));
    while (groups.reduce((a, g) => a + Math.ceil(g[3] / r) + 2, -2) > cols) r++;
    return r;
  }
  function layout(w, cell, gap) {
    F = F || window.CE_FIELD;
    const cols = Math.floor(w / cell), G = [];
    let k = 0, y = 0;
    for (const suite of ["test262", "stress"]) {
      const gs = F.groups.filter(g => g[2] === suite), r = rows(gs, cols);
      let x = 0;
      for (const g of gs) {
        const n = Math.ceil(g[3] / r);
        G.push({ label: g[0], name: g[1], cat: g[4], suite, k, len: g[3], x, y, cols: n, r });
        x += n + 2; k += g[3];
      }
      y += r * cell + gap;
    }
    return { w, h: y - gap, cell, G, n: k };
  }
  let share = null;
  function shares() {                   // per test, the share of engines that pass, 0..15; 16 no verdict
    if (share) return share;
    const all = window.CE_FIELD.ids.map(verdicts), n = window.CE_FIELD.groups.reduce((a, g) => a + g[3], 0);
    share = new Uint8Array(n);
    for (let k = 0; k < n; k++) {
      let p = 0, t = 0;
      for (const b of all) { const s = at(b, k); if (s < 2) { t++; p += s; } }
      share[k] = t ? Math.floor(p / t * 15) : 16;
    }
    return share;
  }
  const RAMP = Array.from({ length: 16 }, (_, i) => NO.map((a, c) => Math.round(a + (YES[c] - a) * i / 15))).concat([NONE]);
  function paint(L, dpr, a, b, solid) {
    const c = document.createElement("canvas");
    c.width = Math.round(L.w * dpr); c.height = Math.round(L.h * dpr);
    const g = c.getContext("2d"), im = g.createImageData(c.width, c.height), px = new Uint32Array(im.data.buffer);
    const s = Math.round(L.cell * dpr), lit = solid ? s : Math.max(1, s - Math.max(1, Math.round(dpr * .8)));
    const int = v => (255 << 24 | v[2] << 16 | v[1] << 8 | v[0]) >>> 0;
    const A = a && verdicts(a), B = b && verdicts(b), sh = a ? null : shares(), ramp = RAMP.map(int);
    const one = [int(NO), int(YES), int(NONE), int(NONE)];
    const two = [int(NO), int(YES), int(OTHER), int(BOTH)];
    for (const q of L.G) for (let m = 0; m < q.len; m++) {
      const k = q.k + m, v = A && at(A, k);
      const col = !A ? ramp[sh[k]] : !B ? one[v] : two[(v === 1 ? 1 : 0) + (at(B, k) === 1 ? 2 : 0)];
      const x = (q.x + (m / q.r | 0)) * s, y = Math.round(q.y * dpr) + m % q.r * s;
      for (let j = 0; j < lit; j++) { const o = (y + j) * c.width + x; px.fill(col, o, o + lit); }
    }
    g.putImageData(im, 0, 0);
    return c;
  }

  let paths = null;
  function loadPaths(base, v) {
    return paths = paths || new Promise((ok, no) => {
      const s = document.createElement("script");
      s.src = base + "assets/paths.js?v=" + v;
      s.onload = () => {
        let last = "";
        const out = window.CE_PATHS.map(e => { const i = e.indexOf(" "); return last = last.slice(0, parseInt(e.slice(0, i), 36)) + e.slice(i + 1); });
        window.CE_PATHS = null; ok(out);
      };
      s.onerror = () => { paths = null; no(); };
      document.head.appendChild(s);
    });
  }

  function field(box, v) {
    const cv = box.querySelector("canvas"), [l1, l2] = box.querySelectorAll(".lab"), key = box.querySelector(".key"),
      pick = box.querySelector(".pick"), mark = box.querySelector(".at"), base = box.dataset.base || "";
    const name = id => window.CE_FIELD.names[window.CE_FIELD.ids.indexOf(id)];
    let L = null, sel = box.dataset.sel || "", cmp = "", raf = 0, chosen = -1, list = null;

    function labels() {
      const put = (gs, text) => gs.map(g => {
        const w = g.cols * L.cell, t = text(g, w);
        return t && w >= t.length * 7.3 ? '<span style="left:' + g.x * L.cell + 'px">' + esc(t) + "</span>" : "";
      }).join("");
      l1.innerHTML = put(L.G.filter(g => g.suite === "test262"), (g, w) => { const s = g.label.split("/"); return w >= g.label.length * 7.3 || !s[1] ? g.label : s[1] === "other" ? s[0] : s[1]; });
      const low = L.G.filter(g => g.suite === "stress");
      l2.innerHTML = low.map(g => g.cols * L.cell < 16 ? "" : '<a style="left:' + g.x * L.cell + 'px" href="' + base + "cat/" + g.cat + '.html" data-tip="' + esc(g.label + " " + g.name) + '">' + g.label + "</a>").join("");
      l2.style.top = l1.offsetHeight + low[0].y - GAP + 2 + "px";
    }
    function draw(sweep) {
      const w = Math.floor(box.clientWidth), dpr = Math.max(1, Math.round(window.devicePixelRatio || 1));
      if (!w) return;
      if (!L || L.w !== w) {
        L = layout(w, w < 700 ? 2 : 3, GAP);
        cv.width = w * dpr; cv.height = L.h * dpr; cv.style.height = L.h + "px"; cv.style.aspectRatio = "auto";
        labels(); place();
      }
      const next = paint(L, dpr, sel, cmp), g = cv.getContext("2d");
      cancelAnimationFrame(raf);
      const done = () => { g.clearRect(0, 0, cv.width, cv.height); g.drawImage(next, 0, 0); };
      if (!sweep || matchMedia("(prefers-reduced-motion:reduce)").matches) return done();
      let t0 = 0;
      (function step(t) {                // a scan line uncovers the new picture
        t0 = t0 || t;
        const p = t ? Math.min(1, (t - t0) / 650) : 0, x = Math.round(cv.width * (1 - (1 - p) ** 2));
        if (p >= 1) return done();
        if (x) { g.clearRect(0, 0, x, cv.height); g.drawImage(next, 0, 0, x, cv.height, 0, 0, x, cv.height); }
        g.fillStyle = "#fff"; g.fillRect(x, 0, 2 * dpr, cv.height);
        raf = requestAnimationFrame(step);
      })(0);
    }
    function legend() {
      const k = (c, t) => '<span><i style="background:rgb(' + c + ')"></i>' + esc(t) + "</span>";
      key.innerHTML = !sel ? k(NO, "no engine passes") + '<span><i class="ramp"></i></span>' + k(YES, "all pass")
        : cmp ? k(YES, "only " + name(sel)) + k(OTHER, "only " + name(cmp)) + k(BOTH, "both") + k(NO, "neither")
          : k(YES, "passes") + k(NO, "fails") + k(NONE, "cannot be measured");
    }
    function hit(e) {
      const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.left) / L.cell), y = e.clientY - r.top;
      const g = L.G.find(g => x >= g.x && x < g.x + g.cols && y >= g.y && y < g.y + g.r * L.cell);
      if (!g) return null;
      const m = (x - g.x) * g.r + Math.floor((y - g.y) / L.cell);
      return m < g.len ? { g, k: g.k + m } : null;
    }
    const WORD = ["fails", "passes", "cannot be measured on"];
    function says(k) {
      if (!sel) {
        let p = 0, t = 0;
        for (const id of window.CE_FIELD.ids) { const s = at(verdicts(id), k); if (s < 2) { t++; p += s; } }
        return p + " of " + t + " engines pass";
      }
      const s = id => { const x = at(verdicts(id), k); return x === 2 ? "Cannot be measured on " + name(id) : name(id) + " " + WORD[x]; };
      return s(sel) + (cmp ? ", " + s(cmp) : "");
    }
    const load = () => loadPaths(base, v).then(p => { list = p; });
    cv.addEventListener("pointermove", e => {
      if (!L) return;
      const h = hit(e);
      if (!list) load().catch(() => {});
      tip(h && "<b>" + esc(h.g.suite === "stress" ? h.g.label + " " + h.g.name : h.g.label) + "</b><br>" +
        (list ? "<code>" + esc(list[h.k]) + "</code><br>" : "") + esc(says(h.k)), e.clientX, e.clientY);
    });
    cv.addEventListener("pointerleave", () => tip());
    function place() {
      if (!mark || chosen < 0) return;
      const g = L.G.find(g => chosen >= g.k && chosen < g.k + g.len), m = chosen - g.k;
      mark.hidden = false;
      mark.style.left = (g.x + (m / g.r | 0)) * L.cell - 4 + "px";
      mark.style.top = l1.offsetHeight + g.y + m % g.r * L.cell - 4 + "px";
    }
    function report() {
      if (!pick || chosen < 0) return;
      const g = L.G.find(g => chosen >= g.k && chosen < g.k + g.len), k = chosen;
      load().then(() => {
        if (k !== chosen) return;
        pick.innerHTML = '<a href="' + base + "tests/" + g.suite + "/?q=" + encodeURIComponent(list[k]) + '">' + esc(list[k]) + "</a> <span>" + esc(says(k)) + ".</span>";
      }, () => { pick.textContent = "The list of tests did not load. Select the light again."; });
    }
    cv.addEventListener("click", e => { const h = L && hit(e); if (h) { chosen = h.k; place(); report(); } });

    const pickCmp = document.querySelector(".cmp select");
    if (pickCmp) pickCmp.addEventListener("change", () => api.show(sel, pickCmp.value));
    const api = {
      show(a, b, sweep) {
        sel = a; cmp = b && b !== a ? b : "";
        if (pickCmp) pickCmp.value = cmp;
        cv.setAttribute("aria-label", sel ? name(sel) + (cmp ? " compared with " + name(cmp) : "") + ": which tests pass" : "How many engines pass each test");
        legend(); draw(sweep !== false); report();
        if (api.onshow) api.onshow(sel, cmp);
      },
      get cmp() { return cmp; }
    };
    let t;
    new ResizeObserver(() => { clearTimeout(t); t = setTimeout(() => { if (L && L.w !== Math.floor(box.clientWidth)) draw(false); }, 60); }).observe(box);
    CE.main = api;
    if (!box.dataset.wait) api.show(sel, "");
    return api;
  }
  function thumb(cv, id) {
    const L = layout(413, 1, 8), p = paint(L, 1, id, "", true);
    cv.width = p.width; cv.height = p.height;
    cv.getContext("2d").drawImage(p, 0, 0);
  }

  return { esc, fmt, tip, dots, field, thumb };
})();
