/*---
title: A pattern that multiplies when alternatives are expanded
---*/
function amp(n, inner) {
  var p = [],
    c = "";
  for (var i = 0; i < n; i++) {
    var h = "\\x" + ("0" + (i + 1).toString(16)).slice(-2);
    c += h;
    if (i < n - 1) p.push(h);
  }
  return "(?:[" + c + "]" + inner + "|" + p.join("|") + ")";
}
result = new RegExp(amp(40, amp(40, "(?:a|b){1,2}".repeat(200)))).test("x");
