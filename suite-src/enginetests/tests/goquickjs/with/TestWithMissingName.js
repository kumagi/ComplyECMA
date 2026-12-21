/*---
description: go-quickjs TestWithMissingName
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var parent = {}, obj = Object.create(parent), calls = 0;
		for (var i = 0; i < 32; i++) parent["p" + i] = i;
		function read(o, x) { with (o) { return x } }
		var a = [read(obj, 1), read(obj, 2)];
		parent.x = 3;
		a.push(read(obj, 4));
		delete parent.x;
		a.push(read(obj, 5));
		Object.setPrototypeOf(parent, new Proxy({x: 6}, {
			has(t, k) { calls++; return Reflect.has(t, k) }
		}));
		a.push(read(obj, 7), calls);
		checkEval(a.join(), "1,2,3,5,6,2");

;__ce.end(undefined);
