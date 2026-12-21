/*---
description: go-quickjs TestAwaitAndYieldAreReservedWhereTheyOperate
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(3, function () {
checkThrows("SyntaxError", "throw 0; function* g() { \\u0079ield }");
});

testCase(4, function () {
checkThrows("SyntaxError", "throw 0; function* g() { var x = \\u0079ield }");
});

testCase(5, function () {
var await = 1; checkEval(String(await), "1");
});

testCase(6, function () {
function f() { var yield = 1; return yield } checkEval(String(f()), "1");
});

testCase(7, function () {
var o = {await: 1, yield: 2}; checkEval(String(o.await + o.yield), "3");
});

;__ce.end(undefined);
