/*---
description: go-quickjs TestPromiseCombinators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.race([Promise.resolve("a")]).then(v => r = v)
;
checkAsync(function () {
return r;
}, "a");

;__ce.end(undefined, $DONE);
