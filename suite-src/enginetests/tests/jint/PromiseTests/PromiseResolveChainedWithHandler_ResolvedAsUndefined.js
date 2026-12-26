/*---
description: jint PromiseTests::PromiseResolveChainedWithHandler_ResolvedAsUndefined
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("Promise.resolve(33).then(() => {});").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "undefined");

;__ce.end(undefined, $DONE);
