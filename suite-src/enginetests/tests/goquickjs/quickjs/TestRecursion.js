/*---
description: go-quickjs TestRecursion
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		function fib(n) { return n < 2 ? n : fib(n - 1) + fib(n - 2); }
		checkEval(fib(20), "6765");
});

testCase(1, function () {

		function fact(n) { return n <= 1 ? 1 : n * fact(n - 1); }
		checkEval(fact(10), "3628800");
});

;__ce.end(undefined);
