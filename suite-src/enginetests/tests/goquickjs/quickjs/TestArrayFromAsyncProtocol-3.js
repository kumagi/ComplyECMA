/*---
description: go-quickjs TestArrayFromAsyncProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var log = []
		function MyArray(...args) { log.push("construct " + args.join()) }
		Array.fromAsync.call(MyArray, {length: 2, 0: "a", 1: "b"}).then(a => {
		  r = log.join("|") + " => " + a[0] + a[1]
		})
;
checkAsync(function () {
return r;
}, "construct 2 => ab");

;__ce.end(undefined, $DONE);
