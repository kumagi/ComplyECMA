/*---
description: go-quickjs TestAsyncGenerators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function* g() { } g().next().then(v => r = String(v.done))
;
checkAsync(function () {
return r;
}, "true");

;__ce.end(undefined, $DONE);
