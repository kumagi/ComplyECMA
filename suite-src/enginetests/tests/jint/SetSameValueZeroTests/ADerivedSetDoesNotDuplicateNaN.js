/*---
description: jint SetSameValueZeroTests::ADerivedSetDoesNotDuplicateNaN
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var d = new Set([NaN, 1]).difference(new Set([1])); d.add(NaN); d.size
;
var d = new Set([NaN, 1]).symmetricDifference(new Set([1])); d.add(NaN); checkEval(d.size, "1");

;__ce.end(undefined);
