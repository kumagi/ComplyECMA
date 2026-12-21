/*---
description: go-quickjs TestJITUpvalueAfterIteratorStep
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function () {
		let x = 0;
		function make(n) {
			let i = 0;
			return { [Symbol.iterator]() { return this }, next() { x++; i++; return { done: i > n, value: i } } };
		}
		function g(it) { let s = 0; for (const v of it) s = s * 3 + x + v; return s }
		const out = [];
		for (let k = 0; k < 200; k++) { x = k; out.push(g(make(5))) }
		return out[0] + "," + out[1] + "," + out[199] + "," + out.reduce((a, b) => (a + b) % 1000003, 0);
	})(), "358,479,24437,479494");

;__ce.end(undefined);
