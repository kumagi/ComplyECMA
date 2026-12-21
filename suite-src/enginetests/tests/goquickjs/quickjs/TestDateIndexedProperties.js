/*---
description: go-quickjs TestDateIndexedProperties
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
class D extends Date {}
		let d = new D(42);
		for (let i = 0; i < 40; i++) d[i] = i;
		let copy = new Date(d);
		d.setTime(-1);
		checkEval([d[0], d[39], d.valueOf(), copy.getTime()].join(","), "0,39,-1,42");

;__ce.end(undefined);
