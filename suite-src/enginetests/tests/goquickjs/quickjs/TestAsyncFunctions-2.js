/*---
description: go-quickjs TestAsyncFunctions
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; (async () => { r = await 5; })()
;
checkAsync(function () {
return r;
}, "5");

;__ce.end(undefined, $DONE);
