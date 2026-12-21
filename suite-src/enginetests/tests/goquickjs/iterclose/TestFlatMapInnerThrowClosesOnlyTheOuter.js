/*---
description: go-quickjs TestFlatMapInnerThrowClosesOnlyTheOuter
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
checkEval((function() {
		let outer = 0, inner = 0;
		const i = {next() { throw new Error("step") }, return() { inner++; return {} }, [Symbol.iterator]() { return this }};
		const o = {next() { return {done: false, value: 1} }, return() { outer++; return {} }, __proto__: Iterator.prototype};
		const f = o.flatMap(() => i);
		let message = "";
		try { f.next() } catch (e) { message = e.message }
		return [message, outer, inner].join();
	})(), "step,1,0");

;__ce.end(undefined);
