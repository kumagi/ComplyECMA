/*---
description: go-quickjs TestAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function f() { r = await Promise.resolve("v"); } f()
;
checkAsync(function () {
return r;
}, "v");

;__ce.end(undefined, $DONE);
