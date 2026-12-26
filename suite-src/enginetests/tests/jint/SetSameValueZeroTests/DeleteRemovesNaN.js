/*---
description: jint SetSameValueZeroTests::DeleteRemovesNaN
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Set([NaN]).delete(NaN)
;
var s = new Set([NaN]); s.delete(NaN); checkEval(s.size, "0");
var s = new Set([NaN]); s.delete(NaN); checkEval(s.has(NaN), "false");

;__ce.end(undefined);
