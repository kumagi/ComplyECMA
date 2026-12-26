/*---
description: jint PromiseTests::PromiseChainedCatchWithUndefinedHandler_CatchChainedCorrectly
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("new Promise((resolve, reject) => { new Promise((innerResolve, innerReject) => {innerReject('Could not connect')}).catch().catch(result => resolve(result)); });").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "Could not connect");

;__ce.end(undefined, $DONE);
