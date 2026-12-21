/*---
description: go-quickjs TestAsyncGeneratorQueue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var it = (async function* () { yield 1 })()
		var broken = Promise.resolve(42)
		Object.defineProperty(broken, "constructor", {
		  get() { throw new RangeError("broken") },
		})
		it.return(broken).then(() => { r = "resolved" }, e => { r = e.constructor.name })
;
checkAsync(function () {
return r;
}, "RangeError");

;__ce.end(undefined, $DONE);
