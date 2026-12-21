/*---
description: go-quickjs TestAnnexBCallAssignmentTarget
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r, out = [];
		function f() { r.push("f"); return {}; }
		for (var src of ["f() = (r.push('rhs'), 1)", "f() += 1", "f()++", "--f()",
			"for (f() in {x: 1}) ;", "for (f() of [1]) ;", "for (f() in {}) ;", "[f() = 1]"]) {
			r = [];
			try { eval(src); r.push("ok") } catch (e) { r.push(e.constructor.name) }
			out.push(r.join());
		}
		checkEval(out.join(" "), "f,ReferenceError f,ReferenceError f,ReferenceError f,ReferenceError f,ReferenceError f,ReferenceError ok f,ReferenceError");
});

testCase(1, function () {
var errs = [];
		for (var src of ["f() &&= 1", "f() ??= 1", "'use strict'; f() = 1", "'use strict'; f()++",
			"'use strict'; for (f() in {}) ;", "[f()] = []", "({a: f()} = {})", "import('x') = 1"]) {
			try { new Function(src); errs.push("ok") } catch (e) { errs.push(e.constructor.name) }
		}
		checkEval(errs.join(), "SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError,SyntaxError");
});

;__ce.end(undefined);
