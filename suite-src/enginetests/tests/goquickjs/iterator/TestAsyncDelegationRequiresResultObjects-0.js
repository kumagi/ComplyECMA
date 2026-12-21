/*---
description: go-quickjs TestAsyncDelegationRequiresResultObjects
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var obj = {}
		obj[Symbol.iterator] = function () {
		  return {
		    next: function () { return {value: 1, done: false} },
		    return: function () { return 1 }
		  }
		}
		async function* asyncg() { yield* obj }
		var iter = asyncg()
		var r = ""
		iter.next().then(function () {
		  iter.return().then(function (res) { r = "resolved:" + res.value },
		    function (e) { r = "rejected:" + e.constructor.name })
		})
;
checkAsync(function () {
return r;
}, "rejected:TypeError");

;__ce.end(undefined, $DONE);
