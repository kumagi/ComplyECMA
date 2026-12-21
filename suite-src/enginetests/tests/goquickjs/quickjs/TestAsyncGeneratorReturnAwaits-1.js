/*---
description: go-quickjs TestAsyncGeneratorReturnAwaits
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		globalThis.r = ""
		async function* g() { return Promise.resolve("value") }
		g().next().then(function (res) { r = res.value + ":" + res.done })
;
checkAsync(function () {
return globalThis.r;
}, "value:true");

;__ce.end(undefined, $DONE);
