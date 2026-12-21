/*---
description: go-quickjs TestAsyncGenerators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function* g() { yield Promise.resolve(9) }
		g().next().then(v => r = v.value)
;
checkAsync(function () {
return r;
}, "9");

;__ce.end(undefined, $DONE);
