/*---
description: go-quickjs TestPromiseWithResolvers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var w = Promise.withResolvers()
		w.promise.then(v => { r = String(v) })
		w.resolve(5)
;
checkAsync(function () {
return r;
}, "5");

;__ce.end(undefined, $DONE);
