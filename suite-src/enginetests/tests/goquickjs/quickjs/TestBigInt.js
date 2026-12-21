/*---
description: go-quickjs TestBigInt
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1n + 2n, "3");
});

testCase(1, function () {
checkEval(2n ** 64n, "18446744073709551616");
});

testCase(2, function () {
checkEval(10n / 3n, "3");
});

testCase(3, function () {
checkEval(String(9007199254740993n), "9007199254740993");
});

testCase(4, function () {
checkEval(String([-1n, -0n, -0x10n, -0o17n, -0b101n, -1_000n, -(2n)]), "-1,0,-16,-15,-5,-1000,-2");
});

testCase(5, function () {
checkEval(-0x7fffffffffffffffn - 1n === -(2n ** 63n), "true");
});

;__ce.end(undefined);
