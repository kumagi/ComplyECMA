/*---
description: jint CapturedArgumentsTests::AnAsyncArrowKeepsItsArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("async function a() { const h = () => arguments[0]; await null; return h; } (async () => { const p = a({ v: \"first\" }); await a({ v: \"second\" }); return (await p)().v; })()").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "first");

;__ce.end(undefined, $DONE);
