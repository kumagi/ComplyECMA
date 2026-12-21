/*---
description: go-quickjs TestAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; (async () => { try { await Promise.reject("e"); } catch (x) { r = "caught" + x; } })()
;
checkAsync(function () {
return r;
}, "caughte");

;__ce.end(undefined, $DONE);
