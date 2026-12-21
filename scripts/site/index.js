/* Front page: the rack of engines drives the field, the read-out and the meters. */
(function () {
  "use strict";
  const CE = window.CE, main = CE.main, $ = id => document.getElementById(id);
  const rack = [...document.querySelectorAll(".rack button")], ids = rack.map(b => b.dataset.i);
  main.onshow = (sel, cmp) => {
    const b = rack[ids.indexOf(sel)];
    CE.dots($("r-name"), b.querySelector("b").textContent);
    $("r-name").href = "engine/" + sel + "/";
    $("r-sub").textContent = b.dataset.sub;
    CE.dots($("r-t"), b.dataset.t); CE.dots($("r-s"), b.dataset.s);
    rack.forEach(x => x.setAttribute("aria-pressed", x === b));
    document.querySelectorAll(".eq [data-i]").forEach(x => x.classList.toggle("on", x.dataset.i === sel));
    try { history.replaceState(null, "", "#" + sel + (cmp ? "," + cmp : "")); } catch (e) {}
  };
  rack.forEach(b => b.onclick = () => {
    main.show(b.dataset.i, main.cmp);
    $("read").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" });
  });
  // #hermes,quickjs opens the page on that comparison
  const [a, b] = location.hash.slice(1).split(",");
  if (ids.includes(a)) main.show(a, ids.includes(b) ? b : "", false);
  else document.querySelectorAll(".eq [data-i], .rack button").forEach(x => {
    const me = x.dataset.i === document.querySelector(".field").dataset.sel;
    if (x.tagName === "BUTTON") x.setAttribute("aria-pressed", me); else x.classList.toggle("on", me);
  });
  const todo = rack.slice();
  (function next() {
    const b = todo.shift();
    if (b) { CE.thumb(b.querySelector("canvas"), b.dataset.i); setTimeout(next, 0); }
  })();
})();
