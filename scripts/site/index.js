/* Index page: spectrum leaderboard sorting and corpus-matrix switch. */
(function () {
  "use strict";
  const S = window.SPECTRUM, board = document.getElementById("board");
  window.CE.spectra(S, board);
  const ol = board.querySelector("ol");
  document.querySelectorAll("[data-sort]").forEach((b, _, all) => b.onclick = () => {
    all.forEach(x => x.setAttribute("aria-pressed", x === b));
    const k = b.dataset.sort, rows = [...ol.children];
    const sc = r => JSON.parse(r.dataset.s)[k];
    rows.sort((a, b) => sc(b)[0] - sc(a)[0]);
    rows.forEach((r, i) => {
      r.querySelector(".rk").textContent = i + 1;
      r.querySelector(".pc").textContent = sc(r)[1];
      r.querySelector(".pc").dataset.tip = sc(r)[2];
      ol.appendChild(r);
    });
  });
  document.querySelectorAll("[data-matrix]").forEach((b, _, all) => b.onclick = () => {
    all.forEach(x => x.setAttribute("aria-pressed", x === b));
    document.querySelectorAll("[data-mx]").forEach(m => { m.hidden = m.dataset.mx !== b.dataset.matrix; });
  });
})();
