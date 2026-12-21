/*---
description: go-quickjs TestClosedRuntimeKeepsNoStack
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function f(n) { return n ? f(n - 1) + 1 : 0 }), "function f(n) { return n ? f(n - 1) + 1 : 0 }");
});

testCase(1, function () {
var state = [1, 2, 3]; function sum() { return state.reduce((a, b) => a + b) }
;
checkEval(sum(), "6");
});

;__ce.end(undefined);
