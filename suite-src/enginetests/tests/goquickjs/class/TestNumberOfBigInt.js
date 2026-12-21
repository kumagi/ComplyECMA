/*---
description: go-quickjs TestNumberOfBigInt
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(Number(1n)), "1");
});

testCase(1, function () {
checkEval(String(Number(-2n)), "-2");
});

testCase(2, function () {
checkEval(String(Number(-9007199254740993n)), "-9007199254740992");
});

testCase(4, function () {
checkEval(String(Number(Object(5n))), "5");
});

testCase(5, function () {
checkEval(String(new Number(3n).valueOf()), "3");
});

testCase(6, function () {
checkEval(String(Number("3")), "3");
});

testCase(7, function () {
checkEval(String(Number()), "0");
});

testCase(8, function () {
checkEval(String(Number(null)), "0");
});

testCase(9, function () {
checkThrows("TypeError", function () {
1n + 1
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
+1n
});
});

testCase(11, function () {
checkThrows("TypeError", function () {
Math.max(1n)
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
1n | 1
});
});

;__ce.end(undefined);
