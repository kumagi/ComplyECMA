/*---
description: go-quickjs TestCombinatorResolveThatThrows
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var count = 0
		var error = new Error("x")
		function Constructor(executor) {
		  executor(function () { throw error }, function (v) { count++; return {} })
		}
		Constructor.resolve = function (v) { return v }
		var onRejected
		var p = {then: function (res, rej) { onRejected = rej; res() }}
		Promise.allSettled.call(Constructor, [p])
		var after = count
		onRejected()
		onRejected();
		checkEval([after, count].join(","), "1,1");

;__ce.end(undefined);
