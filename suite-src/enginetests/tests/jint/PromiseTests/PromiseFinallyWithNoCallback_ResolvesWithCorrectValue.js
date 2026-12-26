/*---
description: jint PromiseTests::PromiseFinallyWithNoCallback_ResolvesWithCorrectValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("Promise.resolve(2).finally()").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "2");

;__ce.end(undefined, $DONE);
