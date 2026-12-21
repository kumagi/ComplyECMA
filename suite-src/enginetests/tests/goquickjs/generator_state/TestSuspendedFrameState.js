/*---
description: go-quickjs TestSuspendedFrameState
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(1, function () {

		function* g() { try { yield 1; } catch (e) { return "caught " + e; } return "fell through"; }
		var it = g();
		it.next();
		function a() { return b(); }
		function b() {
			var s = 0;
			try { s += 1; } finally { s += 2; }
			try { s += 10; throw 5; } catch (x) { s += x; }
			return s;
		}
		a();
		checkEval(JSON.stringify(it.throw("boom")), "{\"value\":\"caught boom\",\"done\":true}");
});

testCase(2, function () {

		var fns = [];
		function* g() { for (let i = 0; i < 3; i++) { fns.push(() => i); yield; } }
		function h() { let z = 42; var k = () => z; return k(); }
		function w() { return h(); }
		var it = g();
		it.next(); w(); it.next(); w(); it.next(); w(); it.next();
		checkEval(fns.map(f => f()).join(), "0,1,2");
});

;__ce.end(undefined);
