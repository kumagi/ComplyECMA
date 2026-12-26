/*---
description: jint SetSameValueZeroTests::ADerivedSetCanDeleteNaN
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Set([NaN, 1]).difference(new Set([1])).delete(NaN)
;
var d = new Set([NaN, 1]).difference(new Set([1])); d.delete(NaN); checkEval(d.size, "0");

;__ce.end(undefined);
