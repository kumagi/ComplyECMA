/*---
description: go-quickjs TestYieldStarForwards
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* inner() { yield 1; yield 2; return 3; }
		  function* outer() { var r = yield* inner(); yield r; }
		  checkEval([...outer()].join(","), "1,2,3");
});

testCase(1, function () {
function* inner() { var a = yield 1; var b = yield a * 2; return b; }
		  function* outer() { return yield* inner(); }
		  var it = outer();
		  checkEval(JSON.stringify([it.next().value, it.next(5).value, it.next(9).value]), "[1,10,9]");
});

testCase(2, function () {
function* g() { yield* [1, 2]; yield 3; } checkEval([...g()].join(","), "1,2,3");
});

testCase(3, function () {
function* g() { yield* "ab"; } checkEval([...g()].join(","), "a,b");
});

testCase(4, function () {
function* g() { var v = yield* [1, 2]; yield v; } checkEval(JSON.stringify([...g()]), "[1,2,null]");
});

;__ce.end(undefined);
