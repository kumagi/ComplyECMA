/*---
description: jint CapturedArgumentsTests::AnAsyncArrowKeepsItsArguments
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var settled;
(0, eval)("function f() { return async () => { await null; return arguments[0]; }; } var h = f({ v: \"first\" }); f({ v: \"second\" }); h().then(x => x.v)").then(function (v) { settled = v; });
;
checkAsync(function () {
return String(settled);
}, "first");

;__ce.end(undefined, $DONE);
