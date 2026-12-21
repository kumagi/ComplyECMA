/*---
description: go-quickjs TestArrayPushThroughTheChain
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
var log = "", r = [];
		function fill(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
		r.push(fill(3).join());
		Object.defineProperty(Array.prototype, 1, { set(v) { log += "A" + v + "," }, get() { return "g" }, configurable: true });
		r.push(fill(3).join()); delete Array.prototype[1];
		Object.defineProperty(Object.prototype, 0, { set(v) { log += "O" + v + "," }, configurable: true });
		r.push(fill(2).length); delete Object.prototype[0];
		for (var k = 0; k < 40; k++) Array.prototype["m" + k] = k;
		Object.defineProperty(Array.prototype, 2, { value: "ro", writable: false, configurable: true });
		try { r.push(fill(3).join()) } catch (e) { r.push(e.constructor.name) } delete Array.prototype[2];
		r.push(fill(4).join(), [1, 2].concat([3]).join(), [3, 1, 2].sort().join(), log);
		checkEval(r.join(" | "), "0,1,2 |  | 2 | TypeError | 0,1,2,3 | 1,2,3 | 1,2,3 | A1,A0,g,2,O0,");

;__ce.end(undefined);
