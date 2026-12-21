/*---
description: go-quickjs TestPromiseCombinators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.all([]).then(v => r = v.length)
;
checkAsync(function () {
return r;
}, "0");

;__ce.end(undefined, $DONE);
