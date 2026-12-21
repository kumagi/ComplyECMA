/*---
description: go-quickjs TestArrayFromAsyncProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var log = []
		function MyArray(...args) { log.push("construct " + args.length) }
		Array.fromAsync.call(MyArray, [1, 2]).then(a => {
		  r = log.join("|") + " => " + (a instanceof MyArray) + "," + a.length
		})
;
checkAsync(function () {
return r;
}, "construct 0 => true,2");

;__ce.end(undefined, $DONE);
