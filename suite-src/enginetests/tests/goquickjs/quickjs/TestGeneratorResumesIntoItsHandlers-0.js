/*---
description: go-quickjs TestGeneratorResumesIntoItsHandlers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict, async]
---*/

		globalThis.out = []
		var error = new Error("boop")
		var g = async function* () {
		  try { yield 1; out.push("not reached") }
		  catch (err) { out.push("caught:" + (err === error)); return "done" }
		}
		var it = g()
		it.next().then(function (ret) {
		  out.push("first:" + ret.value)
		  it.throw(error).then(function (r2) { out.push("second:" + r2.value + ":" + r2.done) },
		    function (e) { out.push("rejected") })
		})
;
checkAsync(function () {
return globalThis.out.join(",");
}, "first:1,caught:true,second:done:true");

;__ce.end(undefined, $DONE);
