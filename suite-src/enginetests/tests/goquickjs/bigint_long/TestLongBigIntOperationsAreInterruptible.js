/*---
description: go-quickjs TestLongBigIntOperationsAreInterruptible
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);0
;
checkEval(String(x % 1000n), "125");
});

testCase(1, function () {
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);0
;
checkEval(String(x % 1000n), "125");
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);function f(a, b) { return a * b }
			for (let i = 0; i < 2e4; i++) f(BigInt(i) << 100n, 3n << 100n);checkEval(0, "0");
checkEval(String(x % 1000n), "125");
});

testCase(2, function () {
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);function f(a, b) { return a * b }
			for (let i = 0; i < 2e4; i++) f(BigInt(i) << 100n, 3n << 100n);0
;
checkEval(String(x % 1000n), "125");
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);checkEval(0, "0");
checkEval(String(x % 1000n), "125");
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);checkEval(0, "0");
checkEval(String(x % 1000n), "125");
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);checkEval(0, "0");
checkEval(String(x % 1000n), "125");
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);checkEval(0, "0");
checkEval(String(x % 1000n), "125");
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);checkEval(0, "0");
checkEval(String(x % 1000n), "125");
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);checkEval(0, "0");
checkEval(String(x % 1000n), "125");
});

testCase(3, function () {
var x = (1n << 20000000n) / 3n, y = (1n << 80000000n) / 3n, s = "7".repeat(6e6);function f(a, b) { return a * b }
			for (let i = 0; i < 2e4; i++) f(BigInt(i) << 100n, 3n << 100n);0
;
checkEval(String(x % 1000n), "125");
});

;__ce.end(undefined);
