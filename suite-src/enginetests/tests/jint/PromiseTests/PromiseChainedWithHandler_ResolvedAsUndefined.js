/*---
description: jint PromiseTests::PromiseChainedWithHandler_ResolvedAsUndefined
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("Promise.reject('error').catch(() => {});").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "undefined");

;__ce.end(undefined, $DONE);
