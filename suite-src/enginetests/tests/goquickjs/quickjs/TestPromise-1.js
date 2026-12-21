/*---
description: go-quickjs TestPromise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.reject("x").catch(e => r = "c" + e)
;
checkAsync(function () {
return r;
}, "cx");

;__ce.end(undefined, $DONE);
