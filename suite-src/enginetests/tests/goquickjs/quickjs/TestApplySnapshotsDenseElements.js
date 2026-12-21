/*---
description: go-quickjs TestApplySnapshotsDenseElements
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var a = ["a","b","c"]
		function read(x,y,z) { a[1] = "changed"; return x+y+z }
		var dense = read.apply(null, a)
		delete a[0]
		var proto = Object.create(Array.prototype)
		Object.defineProperty(proto, 0, {get() { a[1] = "new"; return "A" }})
		Object.setPrototypeOf(a, proto)
		checkEval(dense + "/" + read.apply(null, a), "abc/Anewc");

;__ce.end(undefined);
