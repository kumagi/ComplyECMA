/*---
description: go-quickjs TestDirectEval
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var e = eval; function f() { var x = 1;
		    try { e("x") } catch (err) { return err.constructor.name } } checkEval(f(), "ReferenceError");

;__ce.end(undefined);
