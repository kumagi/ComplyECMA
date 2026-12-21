/*---
description: go-quickjs TestCharCodeAtBelowZeroOfEmpty
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function f(s, x) { return s.charCodeAt(x) }
		var r = []
		for (var i = 0; i < 3; i++) r.push(f("", -0.5), f("", -0.9), f("", 0), f("a", -0.5), f("ab", 1.5))
		checkEval(r.join(), "NaN,NaN,NaN,97,98,NaN,NaN,NaN,97,98,NaN,NaN,NaN,97,98");

;__ce.end(undefined);
