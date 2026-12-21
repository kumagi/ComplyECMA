/*---
description: go-quickjs TestUndefinedRead
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var out = [];
		function a(x) { return x === undefined; }
		function b(undefined) { return undefined; }
		function c() { var undefined = 3; return undefined; }
		function d() { eval("var undefined = 4"); return undefined; }
		function e() { with ({ undefined: 5 }) { return undefined; } }
		function f() { with ({}) { return undefined; } }
		function g() { return eval("undefined"); }
		function h() { "use strict"; return eval("var undefined = 6; undefined"); }
		function k() { eval("var undefined = 7"); return (function () { return undefined; })(); }
		function m() { return typeof undefined; }
		var n = (function () { try { undefined = 9; return undefined; } catch (e) { return e.name; } })();
		var p = (function () { "use strict"; try { undefined = 9; return "no"; } catch (e) { return e.name; } })();
		out.push(a(), a(1), b(2), c(), d(), e(), f(), g(), h(), k(), m(), n, p, undefined, void 0 === undefined);
		var q; try { eval("let undefined = 1"); q = "ok"; } catch (e) { q = e.name; }
		out.push(q);
		checkEval(out.join(), "true,false,2,3,4,5,,,6,7,undefined,,TypeError,,true,ok");

;__ce.end(undefined);
