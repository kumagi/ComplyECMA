/*---
description: jint PromiseTests::PromiseChainedFinally_HandlerCalled
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("new Promise((resolve, reject) => { new Promise((innerResolve, innerReject) => {innerResolve(66)}).finally(() => resolve(16)); });").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "16");

;__ce.end(undefined, $DONE);
