/*---
description: go-quickjs TestArrayFromAsyncProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		Array.fromAsync([1], async function () { return this === globalThis })
		  .then(a => { r = String(a[0]) })
;
checkAsync(function () {
return r;
}, "true");

;__ce.end(undefined, $DONE);
