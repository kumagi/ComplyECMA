/*---
description: jint SetSameValueZeroTests::DeleteLeavesNoStragglerBehindForNaN
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([NaN]); s.delete(NaN); [...s].length
;
var s = new Set([NaN]); s.delete(NaN); var n = 0; s.forEach(function () { n++; }); checkEval(n, "0");
var s = new Set([NaN]); s.delete(NaN); checkEval(Array.from(s.values()).length, "0");

;__ce.end(undefined);
