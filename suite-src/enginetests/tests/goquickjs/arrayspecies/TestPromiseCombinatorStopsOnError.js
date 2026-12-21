/*---
description: go-quickjs TestPromiseCombinatorStopsOnError
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		var closed = 0;
		var endless = {
		  [Symbol.iterator]: () => ({
		    next: () => ({value: null, done: false}),
		    return() { closed++; return {}; },
		  }),
		};
		Promise.resolve = function () { throw new TypeError("no"); };
		Promise.all(endless);
		checkEval(String(closed), "1");
	

;__ce.end(undefined);
