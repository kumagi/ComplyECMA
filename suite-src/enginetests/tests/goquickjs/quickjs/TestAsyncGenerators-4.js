/*---
description: go-quickjs TestAsyncGenerators
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function* g() { throw new Error("x") }
		g().next().catch(e => r = "caught:" + e.message)
;
checkAsync(function () {
return r;
}, "caught:x");

;__ce.end(undefined, $DONE);
