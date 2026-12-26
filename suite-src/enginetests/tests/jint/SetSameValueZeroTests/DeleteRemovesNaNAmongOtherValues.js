/*---
description: jint SetSameValueZeroTests::DeleteRemovesNaNAmongOtherValues
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([1, NaN, 2]); s.delete(NaN); s.size
;
var s = new Set([1, NaN, 2]); s.delete(NaN); checkEval([...s].join(','), "1,2");

;__ce.end(undefined);
