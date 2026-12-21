/*---
description: go-quickjs TestAsyncGeneratorReturnAwaits
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		globalThis.log = []
		var asyncIter = {
		  [Symbol.asyncIterator]() { return this },
		  next() { return {done: false} },
		  get return() { log.push("get return") }
		}
		async function* f() { log.push("start"); yield* asyncIter; log.push("never") }
		Promise.resolve(0)
		  .then(function () { log.push("tick 1") })
		  .then(function () { log.push("tick 2") })
		  .then(function () { log.push("tick 3") })
		var it = f()
		it.next()
		it.return({get then() { log.push("get then") }})
;
checkAsync(function () {
return globalThis.log.join(",");
}, "start,tick 1,get then,tick 2,get return,get then,tick 3");

;__ce.end(undefined, $DONE);
