/*---
description: go-quickjs TestSpreadProxyIteratorLookup
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
Object.prototype[Symbol.iterator] = Array.prototype.values;
		let calls = 0;
		let p = new Proxy([1, 2], { get(target, key, receiver) {
			if (key === Symbol.iterator) {
				calls++;
				return function* () { yield 7; yield 8; };
			}
			return Reflect.get(target, key, receiver);
		}});
		function pair(a, b) { return a + "," + b; }
		checkEval(pair(...p) + ";" + calls, "7,8;1");

;__ce.end(undefined);
