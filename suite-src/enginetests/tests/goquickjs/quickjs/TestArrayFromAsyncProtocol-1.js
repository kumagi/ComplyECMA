/*---
description: go-quickjs TestArrayFromAsyncProtocol
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var p = Promise.resolve({})
		var src = {[Symbol.asyncIterator]() {
		  var i = 0
		  return {async next() { return i++ ? {done: true} : {value: p, done: false} }}
		}}
		Array.fromAsync(src).then(a => { r = String(a.length) + "," + (a[0] === p) })
;
checkAsync(function () {
return r;
}, "1,true");

;__ce.end(undefined, $DONE);
