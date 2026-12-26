/*---
description: jint CapturedArgumentsTests::AnAsyncArrowKeepsItsArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("async function* ag() { yield () => arguments[0]; } (async () => { const it = ag({ v: \"first\" }); const h = (await it.next()).value; await ag({ v: \"second\" }).next(); await it.next(); return h().v; })()").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "first");

;__ce.end(undefined, $DONE);
