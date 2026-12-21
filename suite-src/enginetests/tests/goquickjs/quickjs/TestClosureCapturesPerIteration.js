/*---
description: go-quickjs TestClosureCapturesPerIteration
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/

		const fns = [];
		for (let i = 0; i < 3; i++) fns.push(() => i);
		checkEval(fns[0]() + "," + fns[1]() + "," + fns[2](), "0,1,2");

;__ce.end(undefined);
