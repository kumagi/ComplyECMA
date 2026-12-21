/*---
description: go-quickjs TestLoopLabelSets
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		var n = 0;
		a: b: for (var i = 0; i < 3; i++) { for (;;) { n++; continue a; } }
		var m = 0;
		c: d: e: while (m < 10) { m++; for (;;) { if (m == 2) continue d; if (m == 4) break c; continue e; } }
		var k = 0;
		f: g: { k++; break f; }
		checkEval(n + " " + i + " " + m + " " + k, "3 3 4 1");
});

testCase(1, function () {
checkEval((0, eval)("try { eval(\"a: b: { while (1) { continue a; } }\") } catch (e) { e.name }"), "SyntaxError");
});

;__ce.end(undefined);
