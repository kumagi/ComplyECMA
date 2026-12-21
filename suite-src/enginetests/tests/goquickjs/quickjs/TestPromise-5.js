/*---
description: go-quickjs TestPromise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.resolve(Promise.resolve(5)).then(v => r = v)
;
checkAsync(function () {
return r;
}, "5");

;__ce.end(undefined, $DONE);
