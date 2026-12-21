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
		    return: function () { return {value: 9, done: true} }
		  }
		}
		async function* asyncg() { yield* obj }
		var iter = asyncg()
		var r = ""
		iter.next().then(function () {
		  iter.return(5).then(function (res) { r = res.value + ":" + res.done },
		    function (e) { r = "rejected:" + e.constructor.name })
		})
;
checkAsync(function () {
return r;
}, "9:true");

;__ce.end(undefined, $DONE);
