/*---
description: go-quickjs TestCombinatorResolveThatThrows
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var r = ""
		var thrown = new Error("from resolve")
		var P = function (executor) {
		  return new Promise(function (_, reject) {
		    executor(function () { throw thrown }, reject)
		  })
		}
		P.resolve = Promise.resolve
		Promise.allSettled.call(P, []).then(function () { r = "fulfilled" },
		  function (e) { r = "rejected:" + e.message })
;
checkAsync(function () {
return r;
}, "rejected:from resolve");

;__ce.end(undefined, $DONE);
