/*---
description: go-quickjs TestAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function f() { throw new Error("boom"); } f().catch(e => r = e.message)
;
checkAsync(function () {
return r;
}, "boom");

;__ce.end(undefined, $DONE);
