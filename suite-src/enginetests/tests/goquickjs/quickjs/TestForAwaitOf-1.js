/*---
description: go-quickjs TestForAwaitOf
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function* g() { yield* [1,2,3] }
		(async () => { for await (const v of g()) r += v })()
;
checkAsync(function () {
return r;
}, "123");

;__ce.end(undefined, $DONE);
