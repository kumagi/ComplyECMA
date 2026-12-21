/*---
description: go-quickjs TestPromise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.reject("e").then(v => r = "no").catch(e => r = "yes" + e)
;
checkAsync(function () {
return r;
}, "yese");

;__ce.end(undefined, $DONE);
