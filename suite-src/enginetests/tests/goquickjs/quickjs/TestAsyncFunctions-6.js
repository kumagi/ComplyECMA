/*---
description: go-quickjs TestAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function f() { let s = 0; for (const x of [1,2,3]) s += await x; r = s; } f()
;
checkAsync(function () {
return r;
}, "6");

;__ce.end(undefined, $DONE);
