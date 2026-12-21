/*---
description: go-quickjs TestBigIntBuiltins
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof BigInt, "function");
});

testCase(1, function () {
checkEval(String(BigInt(1)), "1");
});

testCase(2, function () {
checkEval(String(BigInt("123")), "123");
});

testCase(3, function () {
checkEval(String(BigInt(true)) + "," + String(BigInt(false)), "1,0");
});

testCase(4, function () {
checkEval((10n).toString(2), "1010");
});

testCase(5, function () {
checkEval((255n).toString(16), "ff");
});

testCase(6, function () {
checkEval(String((1n).valueOf()), "1");
});

testCase(7, function () {
checkEval(Object.prototype.toString.call(Object(1n)), "[object BigInt]");
});

testCase(8, function () {
checkEval(String(BigInt.asIntN(8, 255n)), "-1");
});

testCase(9, function () {
checkEval(String(BigInt.asUintN(8, 255n)), "255");
});

testCase(10, function () {
checkEval(String(BigInt.asUintN(8, -1n)), "255");
});

testCase(11, function () {
checkEval(String(BigInt.asIntN(64, 2n ** 63n)), "-9223372036854775808");
});

testCase(12, function () {
checkEval(String(BigInt.asIntN(0, 5n)), "0");
});

testCase(13, function () {
checkThrows("RangeError", function () {
BigInt(1.5)
});
});

testCase(14, function () {
checkThrows("RangeError", function () {
BigInt(NaN)
});
});

testCase(15, function () {
checkThrows("RangeError", function () {
BigInt(Infinity)
});
});

testCase(16, function () {
checkThrows("SyntaxError", "BigInt(\"nope\")");
});

testCase(17, function () {
checkThrows("TypeError", function () {
BigInt(Symbol())
});
});

testCase(18, function () {
checkThrows("TypeError", function () {
new BigInt(1)
});
});

;__ce.end(undefined);
