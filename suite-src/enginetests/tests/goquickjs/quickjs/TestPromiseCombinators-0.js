/*---
description: go-quickjs TestPromiseCombinators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.all([1, Promise.resolve(2)]).then(v => r = v.join(","))
;
checkAsync(function () {
return r;
}, "1,2");

;__ce.end(undefined, $DONE);
