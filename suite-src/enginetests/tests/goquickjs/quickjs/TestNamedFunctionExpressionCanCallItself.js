/*---
description: go-quickjs TestNamedFunctionExpressionCanCallItself
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		const f = function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); };
		fact = null;
		checkEval(f(5), "120");

;__ce.end(undefined);
