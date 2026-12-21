/*---
description: go-quickjs TestPromiseCombinators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.all([Promise.reject("e"), 1]).catch(e => r = "c" + e)
;
checkAsync(function () {
return r;
}, "ce");

;__ce.end(undefined, $DONE);
