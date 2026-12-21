/*---
description: go-quickjs TestAsyncGenerators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; const o = { async *m() { yield 7 } }; o.m().next().then(v => r = v.value)
;
checkAsync(function () {
return r;
}, "7");

;__ce.end(undefined, $DONE);
