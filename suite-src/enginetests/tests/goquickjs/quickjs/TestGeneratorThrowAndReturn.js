/*---
description: go-quickjs TestGeneratorThrowAndReturn
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		function* g() { try { yield 1; } catch (e) { yield "caught:" + e; } }
		const it = g(); it.next(); checkEval(it.throw("x").value, "caught:x");
});

testCase(1, function () {

		function* g() { yield 1; yield 2; }
		const it = g(); it.next(); const r = it.return(9);
		checkEval(r.value + "," + r.done, "9,true");
});

testCase(2, function () {

		function* g() { yield 1; }
		const it = g(); it.return(); checkEval(it.next().done, "true");
});

;__ce.end(undefined);
