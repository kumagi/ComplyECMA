/*---
description: go-quickjs TestPromiseCombinators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; Promise.any([Promise.reject(1), Promise.resolve(2)]).then(v => r = v)
;
checkAsync(function () {
return r;
}, "2");

;__ce.end(undefined, $DONE);
