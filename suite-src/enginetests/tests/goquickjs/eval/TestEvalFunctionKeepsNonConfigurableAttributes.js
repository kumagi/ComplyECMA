/*---
description: go-quickjs TestEvalFunctionKeepsNonConfigurableAttributes
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		Object.defineProperty(globalThis, "f", {
			value: 1, writable: true, enumerable: true, configurable: false,
		})
		eval("function f() { return 2222 }")
		var d = Object.getOwnPropertyDescriptor(globalThis, "f");
		checkEval([typeof f, f(), d.writable, d.enumerable, d.configurable].join(","), "function,2222,true,true,false");

;__ce.end(undefined);
