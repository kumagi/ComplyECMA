/*---
description: jint NumberTests::NumberPrototypeMethodsReadTheSlotRatherThanCallingValueOf
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = new Number(); n.valueOf = function () { return 8.5; }; checkEval(n + n, "17");
});

testCase(1, function () {
var n = new Number(); n.toString = function () { return 5; }; checkEval(n + n, "0");
});

;__ce.end(undefined);
