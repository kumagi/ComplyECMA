/*---
description: jint PromiseTests::PromiseResolveViaStatic_ReturnsCorrectValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("Promise.resolve(66);").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "66");

;__ce.end(undefined, $DONE);
