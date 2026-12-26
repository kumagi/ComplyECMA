/*---
description: jint SetSameValueZeroTests::ReAddingNaNAfterDeleteDoesNotDuplicate
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var s = new Set([NaN]); s.delete(NaN); s.add(NaN); s.size
;
var s = new Set([NaN]); s.delete(NaN); s.add(NaN); checkEval([...s].length, "1");

;__ce.end(undefined);
