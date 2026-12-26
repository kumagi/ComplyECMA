/*---
description: jint BigIntTests::BigIntStaysAFunctionANewTargetAndASuperclass
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof BigInt('5'), "bigint");
});

testCase(1, function () {
checkEval(typeof Object(1n), "object");
});

testCase(2, function () {
checkEval(Object(1n) instanceof BigInt, "true");
});

testCase(3, function () {
checkEval(Object.getPrototypeOf(Object(1n)) === BigInt.prototype, "true");
});

testCase(4, function () {
checkEval(Object(1n) + 1n, "2");
});

testCase(5, function () {
checkEval((function () { return typeof this; }).call(1n), "object");
});

testCase(6, function () {
checkEval(Object.getPrototypeOf(Reflect.construct(Object, [], BigInt)) === BigInt.prototype, "true");
});

testCase(7, function () {
class X extends BigInt {} checkEval(X.asIntN(8, 255n), "-1");
});

testCase(8, function () {
class X extends BigInt {} checkEval(Object.getPrototypeOf(X.prototype) === BigInt.prototype, "true");
});

;__ce.end(undefined);
