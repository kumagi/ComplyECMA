/*---
description: go-quickjs TestArrayFromAsync
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r;Array.fromAsync([Promise.reject(new Error("x"))]).catch(e => r = e.message)
;
checkAsync(function () {
return String(r);
}, "x");

;__ce.end(undefined, $DONE);
