/*---
description: go-quickjs TestAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function f() { const a = await 1, b = await 2; r = a + b; } f()
;
checkAsync(function () {
return r;
}, "3");

;__ce.end(undefined, $DONE);
