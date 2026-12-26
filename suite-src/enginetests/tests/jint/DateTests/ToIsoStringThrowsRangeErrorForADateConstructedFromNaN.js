/*---
description: jint DateTests::ToIsoStringThrowsRangeErrorForADateConstructedFromNaN
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () { try { return new Date(NaN).toISOString(); } catch (e) { return e.constructor.name; } })(), "RangeError");

;__ce.end(undefined);
