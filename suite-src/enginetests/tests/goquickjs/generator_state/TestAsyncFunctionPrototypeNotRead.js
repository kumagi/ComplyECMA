/*---
description: go-quickjs TestAsyncFunctionPrototypeNotRead
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var n = 0, m = 0;
		async function af() {}
		Object.defineProperty(af, 'prototype', { get() { n++; return {} } });
		af(); af();
		var aa = async () => {};
		Object.defineProperty(aa, 'prototype', { get() { m++; return {} } });
		aa();
		async function* ag() {}
		ag.prototype = { mine: 1 };
		checkEval([n, m, ag().mine].join(), "0,0,1");

;__ce.end(undefined);
