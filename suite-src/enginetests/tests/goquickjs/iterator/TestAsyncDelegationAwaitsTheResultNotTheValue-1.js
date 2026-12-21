/*---
description: go-quickjs TestAsyncDelegationAwaitsTheResultNotTheValue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/
var r = "";
		async function* f() { yield* [Promise.resolve(1), 2] }
		(async () => { for await (const v of f()) r += v })()
;
checkAsync(function () {
return r;
}, "12");

;__ce.end(undefined, $DONE);
