/*---
description: go-quickjs TestSpreadSharedArguments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function make() { return [1, 2, 3] }
		let original = make(), copy = original.slice()
		delete copy[1]
		Array.prototype[1] = 9
		function mid(a,b,c) { return b }
		checkEval(mid(...original) + ":" + mid(...copy), "2:9");
});

testCase(1, function () {
function make() { return [1, 2, 3] }
		let a = make(), b = make()
		function save(x, y, z) { a[1] = 9; arguments[0] = 7; return arguments }
		let saved = save(...a)
		function* later() { yield arguments[1] }
		let g = later(...b)
		b[1] = 4
		;checkEval([saved[0], saved[1], a[0], a[1], b[0], g.next().value, make().join("")].join(","), "7,2,1,9,1,2,123");
});

;__ce.end(undefined);
