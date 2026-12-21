/*---
description: go-quickjs TestPromise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.resolve(1).finally(() => r += "f").then(v => r += v)
;
checkAsync(function () {
return r;
}, "f1");

;__ce.end(undefined, $DONE);
