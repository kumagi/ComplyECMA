/*---
description: jint CapturedArgumentsTests::AnAsyncArrowKeepsItsArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("async function a() { await null; return () => arguments[0]; } (async () => { const h = await a({ v: \"first\" }); await a({ v: \"second\" }); return h().v; })()").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "first");

;__ce.end(undefined, $DONE);
