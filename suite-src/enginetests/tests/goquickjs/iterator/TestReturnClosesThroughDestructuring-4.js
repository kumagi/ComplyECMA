/*---
description: go-quickjs TestReturnClosesThroughDestructuring
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		var closed = 0
		var src = {[Symbol.iterator]() { return {
		  next() { return {value: Promise.reject("reject"), done: false} },
		  return() { closed++ },
		}}}
		async function f() {
		  var out = "none"
		  try { for await (var _ of src); } catch (e) { out = String(e) }
		  return closed + "," + out
		}
		f().then(v => { r = v })
;
checkAsync(function () {
return r;
}, "1,reject");

;__ce.end(undefined, $DONE);
