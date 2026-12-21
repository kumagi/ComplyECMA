/*---
description: go-quickjs TestForAwaitOf
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = ""; async function* g() { yield 1; yield 2 }
		(async () => { for await (const v of g()) r += v })()
;
checkAsync(function () {
return r;
}, "12");

;__ce.end(undefined, $DONE);
