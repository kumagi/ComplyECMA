/*---
description: jint SetSameValueZeroTests::ADerivedSetKeepsNaNSemantics
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Set([NaN, 1]).difference(new Set([1])).has(NaN)
;
checkEval(new Set([NaN, 1]).symmetricDifference(new Set([1])).has(NaN), "true");
checkEval(new Set([NaN, 1]).intersection(new Set([NaN])).has(NaN), "true");
checkEval(new Set([NaN, 1]).union(new Set([NaN])).has(NaN), "true");

;__ce.end(undefined);
