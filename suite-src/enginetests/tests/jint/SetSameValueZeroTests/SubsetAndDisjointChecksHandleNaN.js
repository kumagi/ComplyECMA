/*---
description: jint SetSameValueZeroTests::SubsetAndDisjointChecksHandleNaN
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
new Set([NaN]).isSubsetOf(new Set([NaN, 1]))
;
checkEval(new Set([NaN, 1]).isSupersetOf(new Set([NaN])), "true");
checkEval(new Set([NaN]).isDisjointFrom(new Set([NaN])), "false");

;__ce.end(undefined);
