/*---
description: go-quickjs TestAsyncGeneratorReturnAwaits
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		globalThis.order = []
		async function* noReturn() {}
		async function* bareReturn() { return }
		async function* explicitReturn() { return undefined }
		Promise.resolve(0)
		  .then(function () { order.push("tick 1") })
		  .then(function () { order.push("tick 2") })
		noReturn().next().then(function () { order.push("g1") })
		bareReturn().next().then(function () { order.push("g2") })
		explicitReturn().next().then(function () { order.push("g3") })
;
checkAsync(function () {
return globalThis.order.join(",");
}, "tick 1,g1,g2,tick 2,g3");

;__ce.end(undefined, $DONE);
