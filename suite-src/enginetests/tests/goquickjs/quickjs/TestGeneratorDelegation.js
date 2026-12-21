/*---
description: go-quickjs TestGeneratorDelegation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {

		function* inner() { yield 1; yield 2; }
		function* outer() { yield* inner(); yield 3; }
		checkEval([...outer()].join(","), "1,2,3");
});

testCase(1, function () {
function* g() { yield* [1,2]; } checkEval([...g()].join(","), "1,2");
});

testCase(2, function () {
function* g() { yield* "ab"; } checkEval([...g()].join(","), "a,b");
});

;__ce.end(undefined);
