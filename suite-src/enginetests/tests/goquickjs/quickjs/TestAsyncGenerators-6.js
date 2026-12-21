/*---
description: go-quickjs TestAsyncGenerators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; class C { static async *m(a = 1) { yield a } }
		C.m().next().then(v => r = v.value)
;
checkAsync(function () {
return r;
}, "1");

;__ce.end(undefined, $DONE);
