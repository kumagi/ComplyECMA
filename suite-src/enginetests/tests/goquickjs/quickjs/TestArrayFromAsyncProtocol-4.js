/*---
description: go-quickjs TestArrayFromAsyncProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		Array.fromAsync.call({}, {length: 4294967296})
		  .then(() => { r = "resolved" }, e => { r = e.constructor.name })
;
checkAsync(function () {
return r;
}, "RangeError");

;__ce.end(undefined, $DONE);
