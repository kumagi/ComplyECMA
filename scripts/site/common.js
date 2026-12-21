/* ComplyECMA shared runtime: theme toggle, tooltip, spectrum drawing. */
window.CE = (function () {
  "use strict";
  const root = document.documentElement;
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g,
    c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const repaint = [];

  /* ---- theme ---- */
  const btn = document.querySelector(".theme");
  const mq = matchMedia("(prefers-color-scheme: dark)");
  const isDark = () => root.dataset.theme ? root.dataset.theme === "dark" : mq.matches;
  if (btn) btn.onclick = () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("ce-theme", root.dataset.theme); } catch (e) {}
    repaint.forEach(f => f());
  };
  mq.addEventListener("change", () => repaint.forEach(f => f()));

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
    if (e.target.closest(".spec")) return;
    const t = e.target.closest("[data-tip]");
    tip(t && esc(t.dataset.tip), e.clientX, e.clientY);
  });
  addEventListener("scroll", () => tip(), { passive: true });

  /* ---- spectrum ----
     S = {groups:[[name, firstBin, nBins]], labels:[..], n:[tests per bin],
          rate:{engineId:[0..1000]}, median:[0..1000]} */
  const GAP = 5;
  function ramp() {
    const p = document.createElement("i"), out = [];
    p.className = "h"; p.style.display = "none"; document.body.appendChild(p);
    const cs = getComputedStyle(p);
    for (let v = 0; v <= 100; v++) { p.style.setProperty("--v", v); out.push(cs.backgroundColor); }
    p.remove();
    return out;
  }
  function layout(S, w) {           // bin -> [x0, x1] in css px
    const u = (w - GAP * (S.groups.length - 1)) / S.n.length, xs = [];
    S.groups.forEach(([, a, k], g) => {
      for (let b = a; b < a + k; b++) xs[b] = [b * u + g * GAP, (b + 1) * u + g * GAP];
    });
    return xs;
  }
  function spectra(S, box) {
    const all = [...box.querySelectorAll("canvas.spec")];
    const cross = document.createElement("div");
    cross.className = "cross"; box.appendChild(cross);
    let xs = [];
    function draw() {
      const col = ramp(), dpr = window.devicePixelRatio || 1;
      for (const c of all) {
        const w = c.clientWidth, h = c.clientHeight;
        if (!w) continue;
        c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
        xs = layout(S, w);
        const g = c.getContext("2d"), r = c.dataset.e ? S.rate[c.dataset.e] : S.median;
        for (let b = 0; b < r.length; b++) {
          const x0 = Math.round(xs[b][0] * dpr), x1 = Math.round(xs[b][1] * dpr);
          g.fillStyle = col[Math.round(r[b] / 10)];
          g.fillRect(x0, 0, Math.max(1, x1 - x0), c.height);
        }
      }
      box.querySelectorAll(".axis-l span").forEach((s, i) => {
        const [, a, k] = S.groups[i];
        if (!xs[a]) return;
        const x0 = xs[a][0], width = xs[a + k - 1][1] - x0;
        s.style.left = x0 + "px"; s.style.width = width + "px";
        s.style.display = width < s.dataset.w ? "none" : "";
      });
    }
    const pct = v => (v === 1000 ? "100" : (v / 10).toFixed(1)) + "%";
    function move(e) {
      const c = e.target, r = c.getBoundingClientRect(), x = e.clientX - r.left;
      let b = xs.findIndex(v => x < v[1]); if (b < 0) b = xs.length - 1;
      const br = box.getBoundingClientRect(), f = all[0].getBoundingClientRect(),
        l = all[all.length - 1].getBoundingClientRect();
      const rows = all.map(a => a.getBoundingClientRect());
      cross.style.display = "block";
      cross.style.left = r.left - br.left + (xs[b][0] + xs[b][1]) / 2 - 1 + "px";
      cross.style.top = Math.min(...rows.map(q => q.top)) - br.top + "px";
      cross.style.height = Math.max(...rows.map(q => q.bottom)) - Math.min(...rows.map(q => q.top)) + "px";
      const id = c.dataset.e;
      tip("<code>" + esc(S.labels[b]) + "</code><br>" +
        (id ? "<b>" + esc(c.dataset.name) + " " + pct(S.rate[id][b]) + "</b> &nbsp; " : "") +
        "median " + pct(S.median[b]) + "<br>" + S.n[b] + " tests", e.clientX, e.clientY);
    }
    for (const c of all) {
      c.addEventListener("pointermove", move);
      c.addEventListener("pointerleave", () => { cross.style.display = "none"; tip(); });
    }
    draw(); repaint.push(draw);
    let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(draw, 60); }).observe(box);
  }
  return { esc, tip, spectra };
})();
