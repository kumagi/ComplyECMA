/*---
description: go-quickjs TestArrayFromAsyncProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var closed = 0
		var src = {[Symbol.asyncIterator]() { return {
		  async next() { return {value: 1, done: false} },
		  async return() { closed++; return {done: true} },
		}}}
		Array.fromAsync(src, async () => { throw new RangeError() })
		  .then(() => { r = "resolved" }, e => { r = e.constructor.name + "," + closed })
;
checkAsync(function () {
return r;
}, "RangeError,1");

;__ce.end(undefined, $DONE);
