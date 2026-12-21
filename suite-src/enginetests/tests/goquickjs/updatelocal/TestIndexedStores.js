/*---
description: go-quickjs TestIndexedStores
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		var log = [];
		Object.defineProperty(Array.prototype, 3, { set(v) { log.push("proto set " + v); }, configurable: true });
		var a = [1, 2, 3, , 5]; a[3] = 9; a[0] = 7;
		delete Array.prototype[3];
		var b = [1, 2]; Object.freeze(b); b[0] = 5;
		var c = [1, 2]; Object.defineProperty(c, 0, { writable: false }); c[0] = 5; c[1] = 6;
		var d = (function () { "use strict"; var x = [1, 2]; Object.defineProperty(x, 1, { writable: false }); try { x[1] = 3; return "no"; } catch (e) { return e.constructor.name; } })();
		function m(p) { arguments[0] = 42; return p; }
		function um(p) { "use strict"; arguments[0] = 42; return p; }
		var e = [m(1), um(1)];
		var f = [0, 1, 2]; f[1.5] = "x"; f["1"] = "y"; f[-0] = "z";
		return JSON.stringify([a, log, b, c, d, e, f, Object.keys(f)]);
	})(), "[[7,2,3,null,5],[\"proto set 9\"],[1,2],[1,6],\"TypeError\",[42,1],[\"z\",\"y\",2],[\"0\",\"1\",\"2\",\"1.5\"]]");

;__ce.end(undefined);
