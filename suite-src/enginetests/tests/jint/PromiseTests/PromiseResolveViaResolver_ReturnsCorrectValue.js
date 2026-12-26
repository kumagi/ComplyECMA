/*---
description: jint PromiseTests::PromiseResolveViaResolver_ReturnsCorrectValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("new Promise((resolve, reject)=>{resolve(66);});").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "66");

;__ce.end(undefined, $DONE);
