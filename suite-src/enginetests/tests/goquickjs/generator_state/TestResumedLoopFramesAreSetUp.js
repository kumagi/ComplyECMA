/*---
description: go-quickjs TestResumedLoopFramesAreSetUp
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var out = [];
		function* e() { for (let i = 0; i < 2; i++) { eval("var x" + i + " = i"); yield typeof x0 + typeof x1; } }
		out.push([...e()].join(), "x0" in globalThis);
		function* w(o) { for (var i = 0; i < 2; i++) with (o) { yield x + i; x += 10; } }
		out.push([...w({ x: 1 })].join());
		var o = { k: 5, *m(a) { for (let i = 0; i < 3; i++) yield this.k + arguments[0] + i + a; } };
		out.push([...o.m(10)].join());
		function* c() { const fs = []; for (let i = 0; i < 3; i++) { fs.push(() => i); yield fs.length; } yield fs.map(f => f()).join(""); }
		out.push([...c()].join());
		checkEval(out.join(" | "), "numberundefined,numbernumber | false | 1,12 | 25,26,27 | 1,2,3,012");

;__ce.end(undefined);
