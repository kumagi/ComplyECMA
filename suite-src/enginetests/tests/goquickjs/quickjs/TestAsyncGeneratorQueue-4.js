/*---
description: go-quickjs TestAsyncGeneratorQueue
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var sync = (function* () {})()
		var next = Object.getPrototypeOf(Object.getPrototypeOf((async function* () {})())).next
		next.call(sync).then(() => { r = "resolved" }, e => { r = e.constructor.name })
;
checkAsync(function () {
return r;
}, "TypeError");

;__ce.end(undefined, $DONE);
