/*---
description: go-quickjs TestPromise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var out = ""; Promise.resolve(1).then(v => out = "got" + v)
;
checkAsync(function () {
return out;
}, "got1");

;__ce.end(undefined, $DONE);
