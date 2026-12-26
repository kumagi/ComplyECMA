/*---
description: jint PromiseTests::PromiseChainedThenReturnsRejectedPromise_ChainedCallsCatchWithPromiseValue
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("new Promise((resolve, reject) => { new Promise((innerResolve, innerReject) => {innerResolve(66)}).then(() => Promise.reject('Error Message')).catch(result => resolve(result)); });").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "Error Message");

;__ce.end(undefined, $DONE);
