/*---
description: jint PromiseCombinatorSettleCountTests::AnEmptyIterableSettlesOnce
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("Promise.any([]).catch(e => e.constructor.name + ' ' + e.errors.length)").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "AggregateError 0");

;__ce.end(undefined, $DONE);
