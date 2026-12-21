/*---
description: go-quickjs TestAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function f() { return 42; } f().then(v => r = v)
;
checkAsync(function () {
return r;
}, "42");

;__ce.end(undefined, $DONE);
