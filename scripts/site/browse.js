/* ComplyECMA test list. One component for every page that lists tests.
   window.PAGE: {engines:[[id,name]], base, rev, v, focus, suite, data:[..],
                 cats:{id:[name,slug]}, rows?}
   A row has suite (as measured: test262, scripts, enginetests), kind (as shown:
   test262, stress), p (path) and sp (path as shown).
   Rows come either inline (PAGE.rows) or from assets/browse-{corpus,div}.js.
   Verdict letters: P pass, A/E/X/C fail, T timeout, U not measurable, M/s/. no result. */
(function () {
  "use strict";
  const P = window.PAGE, { esc } = window.CE;
  const ENG = P.engines, N = ENG.length;
  const FAIL = new Set("AETXC"), CLS = { P: "P", T: "T", A: "F", E: "F", X: "F", C: "F", U: "U" };
  const WORD = { P: "pass", A: "fail", E: "fail", X: "fail", C: "crash", T: "timeout", U: "not measurable, the engine lacks a test hook", M: "no result", s: "skipped", ".": "not run" };
  const BATCH = 200;
  const fmt = window.CE.fmt;
  const engIdx = id => ENG.findIndex(e => e[0] === id);

  function unpack(kind, raw) {
    if (kind === "div") return raw.rows.map(r => ({ suite: "test262", kind: "test262", p: "test/" + r[0], sp: "test/" + r[0], src: "test262", srcn: "test262", lic: "", cat: "", d: r[1], h: "", e: r[2] }));
    return raw.rows.map(r => { const s = raw.srcs[r[2]]; const suite = raw.suites[r[0]]; return { suite, kind: "stress", p: r[1], sp: (suite === "scripts" ? "ekuma/" : "") + r[1], src: s[0], srcn: s[1], lic: s[2], cat: raw.cats[r[3]], d: r[4], h: r[5], e: r[6] }; });
  }
  function tally(rows) {
    for (const r of rows) {
      let p = 0, f = 0;
      for (let i = 0; i < N; i++) { const c = r.e[i]; if (c === "P") p++; else if (FAIL.has(c)) f++; }
      r.np = p; r.nf = f;
    }
    return rows;
  }

  /* ---- tiny JS highlighter for the source view ---- */
  const TOK = /(\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$))|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`)|\b(async|await|break|case|catch|class|const|continue|debugger|default|delete|do|else|export|extends|finally|for|function|if|import|in|instanceof|let|new|of|return|static|super|switch|this|throw|try|typeof|var|void|while|with|yield|true|false|null|undefined)\b|\b(0[xXbBoO][\da-fA-F_]+n?|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?n?)\b/g;
  function highlight(src) {
    let out = "", last = 0;
    src.replace(TOK, (m, c, s, k, n, at) => {
      out += esc(src.slice(last, at)) + '<span class="tok-' + (c ? "c" : s ? "s" : k ? "k" : "n") + '">' + esc(m) + "</span>";
      last = at + m.length; return m;
    });
    return out + esc(src.slice(last));
  }

  const cell = (ch, i, big) => '<span class="vd ' + (CLS[ch] || "N") + (big ? " lg" : "") + '" data-tip="' + esc(ENG[i][1] + ": " + WORD[ch]) + '"></span>';

  /* ---- source and messages of one test, from assets/t/<n>.js ---- */
  const SHARDS = 4096, shard = {};       // same number as in report_site.py
  window.CE_T = (n, d) => { shard[n].data = d; };
  function info(r) {
    const key = r.suite + ":" + r.p;
    let n = 0x811c9dc5;
    for (const b of new TextEncoder().encode(key)) n = Math.imul(n ^ b, 0x01000193) >>> 0;
    n %= SHARDS;
    if (!shard[n]) {
      shard[n] = {};
      shard[n].ready = new Promise((ok, no) => {
        const s = document.createElement("script");
        s.src = P.base + "assets/t/" + n + ".js?v=" + P.v;
        s.onload = ok; s.onerror = () => { delete shard[n]; no(); };
        document.head.appendChild(s);
      });
    }
    const box = shard[n];
    return box.ready.then(() => box.data[key] || ["", []]);
  }

  const elink = i => '<a href="' + P.base + "engine/" + ENG[i][0] + '/">' + esc(ENG[i][1]) + "</a>";
  function detail(r, focus, got) {
    const cat = P.cats[r.cat], t262 = r.suite === "test262", groups = [], seen = new Set();
    // one entry per distinct message; the engine this page is about comes first
    for (const [m, es] of got[1]) { groups.push([m, es]); es.forEach(i => seen.add(i)); }
    const mute = [];
    for (let i = 0; i < N; i++) if (!seen.has(i) && (FAIL.has(r.e[i]) || r.e[i] === "U")) mute.push(i);
    if (mute.length) groups.push(["", mute]);
    const rank = g => g[1].includes(focus) ? -1 : r.e[g[1][0]] === "U" ? 99 : g[1][0];
    groups.sort((a, b) => rank(a) - rank(b));
    const li = groups.map(([m, es]) => {
      const c = r.e[es[0]] || ".", me = es.includes(focus);
      return "<li" + (me ? ' class="me"' : "") + '><p><span class="vd ' + (CLS[c] || "N") + '"></span>' + es.map(elink).join(", ") + "</p>" +
        (m ? '<pre class="msg" tabindex="0">' + esc(m) + "</pre>" : '<p class="muted">No message recorded.</p>') + "</li>";
    }).join("");
    const d = r.d || r.h || "";
    return '<div class="dg"><div>' + (d.length > 90 ? '<p class="full">' + esc(d) + "</p>" : "")   // the row cuts long ones
       +
      (r.d && r.h ? '<p class="full muted">' + esc(r.h) + "</p>" : "") +
      (li ? "<h4>How it fails</h4><ul class=\"errs\">" + li + "</ul>" : '<p class="muted">No engine fails this test.</p>') +
      '<p class="from">From ' + (t262 ? '<a href="https://github.com/tc39/test262/blob/' + P.rev + "/" + esc(r.p) + '" target="_blank" rel="noopener">test262 on GitHub</a>' : esc(r.srcn || r.src) + (r.lic ? " · " + esc(r.lic) : "")) +
      (cat ? ' · <a href="' + P.base + "cat/" + cat[1] + '.html">' + esc(cat[0]) + "</a>" : "") + "</p></div><div><h4>Test source</h4>" +
      (got[0] ? '<pre class="src" tabindex="0"><code>' + highlight(got[0]) + "</code></pre>" : '<p class="muted">The source is not available here.</p>') + "</div></div>";
  }

  /* ---- a row's detail slides open and shut, so the eye can follow what belongs to what ----
     Starts from the height it has now: also right when a click or the loaded test comes in the middle of a slide. */
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  function slide(f, open, { from = f.offsetHeight, change, done } = {}) {
    if (f._a) { f._a.cancel(); f._a = null; }
    if (change) change();
    const to = open ? f.offsetHeight : 0, end = () => { f._a = null; f.style.overflow = ""; if (done) done(); };
    if (still.matches || from === to) { end(); return; }
    f.style.overflow = "clip";             // not "hidden": that would undo position:sticky inside
    f._a = f.animate([{ height: from + "px" }, { height: to + "px" }],
      { duration: open ? 300 : 200, easing: "cubic-bezier(.4,0,.2,1)" });   // a gentle start: that is when the eye looks
    f._a.onfinish = end;
  }

  /* ---- list ---- */
  function List(box, ROWS, opt) {
    const q0 = opt.filters ? new URLSearchParams(location.search) : new URLSearchParams();
    const fixed = P.focus ? engIdx(P.focus) : -1;
    const st = {
      e: fixed >= 0 ? fixed : engIdx(q0.get("e")), r: q0.get("r") || "all", a: q0.get("a") || "all",
      suite: q0.get("suite") || "all", src: q0.get("src") || "all", cat: q0.get("cat") || "all",
      sort: q0.get("sort") || opt.sort || "path", q: q0.get("q") || ""
    };
    let cur = [], shown = 0;
    const uniq = k => [...new Set(ROWS.map(r => r[k]))].sort();
    const suites = uniq("kind"), srcs = uniq("src"), cats = uniq("cat").filter(Boolean);

    box.innerHTML = (opt.filters ? '<form class="filters" onsubmit="return false"></form>' : "") +
      '<div class="count" aria-live="polite"></div><table class="tl" style="--n:' + N + '"><colgroup></colgroup><thead></thead><tbody></tbody></table>' +
      '<button class="more" type="button" hidden></button><div class="lg-key"><span><i class="vd P"></i>pass</span><span><i class="vd F"></i>fail</span><span><i class="vd T"></i>timeout</span><span><i class="vd U"></i>not measurable</span><span><i class="vd N"></i>no result</span></div>';
    const $ = s => box.querySelector(s), form = $(".filters"), tbody = $("tbody"), more = $(".more");

    const sel = (k, label, opts) => '<label>' + label + '<select name="' + k + '">' + opts.map(o => '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(st[k]) ? " selected" : "") + ">" + esc(o[1]) + "</option>").join("") + "</select></label>";
    function bar() {
      if (!form) return;
      const on = st.e >= 0, nm = on ? ENG[st.e][1] : "";
      let h = '<label class="q">Search<input name="q" type="search" placeholder="Path or description" value="' + esc(st.q) + '"></label>';
      if (fixed < 0) h += sel("e", "Engine", [[-1, "Any engine"]].concat(ENG.map((e, i) => [i, e[1]])));
      if (on) h += sel("r", nm + " result", [["all", "Any result"], ["pass", "Pass"], ["fail", "Fail or timeout"], ["timeout", "Timeout only"], ["unm", "Not measurable"], ["none", "No result"]].concat(st.r === "hard" ? [["hard", "Non-assertion failure"]] : []));
      const a = [["all", "Any"], ["split", "Engines disagree"], ["close", "Close to an even split"], ["nobody", "Nobody passes"]];
      if (on) a.push(["easy", nm + " fails, most pass"], ["onlyfail", "Only " + nm + " fails"], ["onlypass", "Only " + nm + " passes"]);
      h += sel("a", "Agreement", a);
      if (suites.length > 1) h += sel("suite", "Suite", [["all", "All suites"]].concat(suites.map(s => [s, s === "stress" ? "stress tests" : s])));
      if (srcs.length > 1) h += sel("src", "Project", [["all", "All projects"]].concat(srcs.map(s => [s, s])));
      if (cats.length > 1) h += sel("cat", "Category", [["all", "All categories"]].concat(Object.keys(P.cats).filter(c => cats.includes(c)).map(c => [c, P.cats[c][0]])));
      const so = [["path", "Path"], ["fails", "Most engines failing"], ["split", "Most contested"]];
      if (on) so.push(["myfails", nm + " failures first"]);
      h += sel("sort", "Sort by", so) + '<button type="button">Reset</button>';
      form.innerHTML = h;
    }
    function match(r, q) {
      if (st.suite !== "all" && r.kind !== st.suite) return false;
      if (st.src !== "all" && r.src !== st.src) return false;
      if (st.cat !== "all" && r.cat !== st.cat) return false;
      const c = st.e >= 0 ? r.e[st.e] || "." : "", n = r.np + r.nf;
      if (c && st.r !== "all") {
        if (st.r === "pass" && c !== "P") return false;
        if (st.r === "fail" && !FAIL.has(c)) return false;
        if (st.r === "timeout" && c !== "T") return false;
        if (st.r === "hard" && (!FAIL.has(c) || c === "A")) return false;
        if (st.r === "unm" && c !== "U") return false;
        if (st.r === "none" && (c === "P" || c === "U" || FAIL.has(c))) return false;
      }
      switch (st.a) {
        case "split": if (!r.np || !r.nf) return false; break;
        case "close": if (n < 4 || Math.min(r.np, r.nf) / n < .4) return false; break;
        case "nobody": if (r.np || !r.nf) return false; break;
        case "easy": if (!FAIL.has(c) || r.np <= r.nf) return false; break;
        case "onlyfail": if (!FAIL.has(c) || r.nf !== 1 || !r.np) return false; break;
        case "onlypass": if (c !== "P" || r.np !== 1 || !r.nf) return false; break;
      }
      if (q) { if (!r._s) r._s = (r.sp + "\n" + r.d + "\n" + r.h).toLowerCase(); if (!r._s.includes(q)) return false; }
      return true;
    }
    function head() {
      const p = new Array(N).fill(0), f = new Array(N).fill(0);
      for (const r of cur) for (let i = 0; i < N; i++) { const c = r.e[i]; if (c === "P") p[i]++; else if (FAIL.has(c)) f[i]++; }
      const on = st.e >= 0;
      $("colgroup").innerHTML = (on ? '<col class="cv">' : "") + "<col>" + '<col class="ce">'.repeat(N);
      $("thead").innerHTML = "<tr>" + (on ? "<th><span class=vh>" + esc(ENG[st.e][1]) + "</span></th>" : "") +
        '<th style="vertical-align:bottom">' + (opt.filters ? "Test <span style='float:right;padding-right:10px'>% passing in this view</span>" : "Test") + "</th>" + ENG.map((e, i) => {
          const n = p[i] + f[i], v = n ? (p[i] === n ? 100 : Math.min(99, Math.round(p[i] / n * 100))) : null;
          return '<th class="rot' + (i === st.e ? " foc" : "") + '" data-tip="' + esc(e[1] + ": " + (n ? fmt(p[i]) + " of " + fmt(n) + " pass" : "no results here")) + '"><a href="' + P.base + "engine/" + e[0] + '/">' + esc(e[1]) + "</a>" + (opt.filters ? "<em>" + (v == null ? "–" : v) + "</em>" : "") + "</th>";
        }).join("") + "</tr>";
      if (form) box.style.setProperty("--ft", (getComputedStyle(form).position === "sticky" ? form.offsetHeight : 0) + "px");
    }
    function rowsHTML(a, b) {
      let h = "";
      for (let i = a; i < b; i++) {
        const r = cur[i], cut = r.sp.lastIndexOf("/") + 1, d = r.d || r.h;
        h += '<tr class="t" data-i="' + i + '">' + (st.e >= 0 ? '<td class="big">' + cell(r.e[st.e] || ".", st.e, true) + "</td>" : "") +
          '<td class="nmc"><button type="button" aria-expanded="false"><span class="dir">' + esc(r.sp.slice(0, cut)) + "</span>" + esc(r.sp.slice(cut)) + "</button>" + (d ? "<p>" + esc(d) + "</p>" : "") + "</td>";
        for (let j = 0; j < N; j++) h += '<td class="c' + (j === st.e ? " foc" : "") + '">' + cell(r.e[j] || ".", j) + "</td>";
        h += "</tr>";
      }
      return h;
    }
    function next() {
      const end = Math.min(shown + BATCH, cur.length);
      tbody.insertAdjacentHTML("beforeend", rowsHTML(shown, end)); shown = end;
      more.hidden = end >= cur.length;
      more.textContent = "Show " + fmt(Math.min(BATCH, cur.length - end)) + " more";
      $(".count").innerHTML = opt.filters ? "<b>" + fmt(cur.length) + "</b> of " + fmt(ROWS.length) + " tests" + (end < cur.length ? ", first " + fmt(end) + " shown" : "") : "";
    }
    function apply() {
      const q = st.q.trim().toLowerCase();
      cur = ROWS.filter(r => match(r, q));
      const path = (a, b) => a.sp < b.sp ? -1 : a.sp > b.sp ? 1 : 0, bad = r => FAIL.has(r.e[st.e]) ? 1 : 0;
      if (st.sort === "fails") cur.sort((a, b) => b.nf - a.nf || path(a, b));
      else if (st.sort === "split") cur.sort((a, b) => Math.min(b.np, b.nf) - Math.min(a.np, a.nf) || path(a, b));
      else if (st.sort === "myfails" && st.e >= 0) cur.sort((a, b) => bad(b) - bad(a) || b.np - a.np || path(a, b));
      else if (st.sort !== "given") cur.sort(path);
      tbody.innerHTML = ""; shown = 0; head(); next();
      if (!cur.length) $(".count").innerHTML = '<div class="empty">No tests match. Loosen a filter or reset.</div>';
      if (cur.length === 1) toggle(tbody.firstChild);
      if (opt.filters) {
        const u = new URLSearchParams();
        for (const k of ["q", "r", "a", "suite", "src", "cat", "sort"]) if (st[k] && st[k] !== "all" && !(k === "sort" && st[k] === "path")) u.set(k, st[k]);
        if (fixed < 0 && st.e >= 0) u.set("e", ENG[st.e][0]);
        try { history.replaceState(null, "", location.pathname + (u.size ? "?" + u : "") + location.hash); } catch (e) {}
      }
    }
    function toggle(tr) {
      const b = tr.querySelector("button"), n = tr.nextElementSibling, on = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", on);
      if (n && n.classList.contains("det")) {     // open, or still closing
        slide(n.querySelector(".fold"), on, { done: on ? null : () => n.remove() });
        return;
      }
      const d = document.createElement("tr"); d.className = "det";
      d.innerHTML = '<td colspan="' + (N + 1 + (st.e >= 0 ? 1 : 0)) + '"><div class="fold"><div class="pad"><p class="wait"><i></i>Loading the test…</p></div></div></td>';
      const r = cur[+tr.dataset.i], f = d.querySelector(".fold"), focus = st.e;
      const fill = h => {
        const change = () => { f.firstChild.innerHTML = h; f.firstChild.classList.add("in"); };
        if (b.getAttribute("aria-expanded") === "true") slide(f, true, { change }); else change();
      };
      tr.after(d); slide(f, true, { from: 0 });
      info(r).then(x => fill(detail(r, focus, x)),
        () => fill('<p class="muted">The source and messages did not load. Close the test and open it again.</p>'));
    }
    tbody.addEventListener("click", e => { const tr = e.target.closest("tr.t"); if (tr) toggle(tr); });
    more.onclick = next;
    if (form) {
      let t;
      form.addEventListener("input", e => { if (e.target.name === "q") { st.q = e.target.value; clearTimeout(t); t = setTimeout(apply, 140); } });
      form.addEventListener("change", e => {
        const k = e.target.name; if (k === "q") return;
        st[k] = k === "e" ? +e.target.value : e.target.value;
        if (k === "e") {
          if (st.e < 0) { st.r = "all"; if (/^(easy|only)/.test(st.a)) st.a = "all"; if (st.sort === "myfails") st.sort = "path"; }
          bar(); form.elements.e.focus();
        }
        apply();
      });
      form.addEventListener("click", e => {
        if (e.target.tagName !== "BUTTON") return;
        Object.assign(st, { e: fixed, r: "all", a: "all", suite: "all", src: "all", cat: "all", sort: "path", q: "" });
        bar(); apply();
      });
      addEventListener("resize", () => box.style.setProperty("--ft", (getComputedStyle(form).position === "sticky" ? form.offsetHeight : 0) + "px"));
    }
    bar(); apply();
  }

  /* ---- mount ---- */
  document.querySelectorAll("pre[data-hl]").forEach(p => { p.innerHTML = highlight(p.textContent); });
  document.querySelectorAll(".mem").forEach(t => {      // memory page: a row opens in place, like a test
    const button = tr => tr.querySelector("button"), isOpen = tr => button(tr).getAttribute("aria-expanded") === "true";
    const toggle = (tr, on) => {
      const d = tr.nextElementSibling, f = d.querySelector(".fold"), from = d.hidden ? 0 : f.offsetHeight;
      button(tr).setAttribute("aria-expanded", on);
      d.hidden = false;
      slide(f, on, { from, done: on ? null : () => { d.hidden = true; } });
    };
    t.addEventListener("click", e => {
      const tr = e.target.closest("tr.t");
      if (!tr) return;
      const on = !isOpen(tr);
      toggle(tr, on);
      try { history.replaceState(null, "", on ? "#" + tr.id : location.pathname); } catch (e) {}   // a link to share
    });
    const linked = () => { const tr = document.getElementById(location.hash.slice(1)); if (tr && t.contains(tr)) { button(tr).setAttribute("aria-expanded", true); tr.nextElementSibling.hidden = false; tr.scrollIntoView(); } };
    addEventListener("hashchange", linked); linked();
  });
  if (P.lists) {           // index: a few short curated lists, switched by tabs
    const box = document.getElementById("list"), tabs = document.querySelectorAll("[data-list]");
    const all = tally(unpack("corpus", P.rows));
    const show = k => { tabs.forEach(t => t.setAttribute("aria-pressed", t.dataset.list === k)); List(box, P.lists[k].map(i => all[i]), { sort: "given" }); };
    // note: each call rebuilds #list, so listeners on the old nodes go with them
    tabs.forEach(t => t.onclick = () => show(t.dataset.list));
    show(tabs[0].dataset.list);
    return;
  }
  const box = document.getElementById("list");
  if (!box) return;
  if (P.rows) { List(box, tally(unpack("corpus", P.rows)), { filters: true }); return; }
  const load = k => new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = P.base + "assets/browse-" + k + ".js?v=" + P.v;
    s.onload = () => { const g = k === "div" ? "BC_DIV" : "BC_CORPUS"; ok(unpack(k, window[g])); window[g] = null; };
    s.onerror = no; document.head.appendChild(s);
  });
  Promise.all(P.data.map(load)).then(parts => {
    let rows = [].concat(...parts);
    if (P.suite) rows = rows.filter(r => r.kind === P.suite);
    List(box, tally(rows), { filters: true });
  }).catch(() => { box.innerHTML = '<p class="empty">The test data did not load. Check your connection and reload the page.</p>'; });
})();
