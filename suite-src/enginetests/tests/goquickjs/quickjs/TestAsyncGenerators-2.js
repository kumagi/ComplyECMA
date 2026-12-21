/*---
description: go-quickjs TestAsyncGenerators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function* g() { const x = await 5; yield x * 2 }
		g().next().then(v => r = v.value)
;
checkAsync(function () {
return r;
}, "10");

;__ce.end(undefined, $DONE);
