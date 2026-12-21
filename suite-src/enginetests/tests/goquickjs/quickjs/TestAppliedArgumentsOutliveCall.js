/*---
description: go-quickjs TestAppliedArgumentsOutliveCall
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
function* later() { yield arguments[0] }
		function save() { return arguments }
		const a = [1, 2], gen = Reflect.apply(later, null, a);
		const saved = save.apply(null, a);
		a[0] = 9;
		function nested() { save(...a); return arguments[0] }
		checkEval([gen.next().value, saved[0], nested.apply(null, [7])].join(), "1,1,7");

;__ce.end(undefined);
