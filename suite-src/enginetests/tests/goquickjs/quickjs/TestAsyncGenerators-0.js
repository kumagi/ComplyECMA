/*---
description: go-quickjs TestAsyncGenerators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function* g() { yield 1; yield 2 }
		g().next().then(v => r = v.value + "," + v.done)
;
checkAsync(function () {
return r;
}, "1,false");

;__ce.end(undefined, $DONE);
