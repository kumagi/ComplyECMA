/*---
description: go-quickjs TestClosures
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		function counter() {
			let n = 0;
			return function() { n++; return n; };
		}
		const c = counter();
		c(); c(); checkEval(c(), "3");
});

testCase(1, function () {

		function pair() {
			let n = 0;
			return [function() { n++; }, function() { return n; }];
		}
		const p = pair();
		p[0](); p[0]();
		checkEval(p[1](), "2");
});

testCase(2, function () {

		function counter() { let n = 0; return () => ++n; }
		const a = counter(), b = counter();
		a(); a();
		checkEval(b(), "1");
});

;__ce.end(undefined);
