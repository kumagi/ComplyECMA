/*---
description: go-quickjs TestBigIntBitwise
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(12n & 10n), "8");
});

testCase(1, function () {
checkEval(String(12n | 10n), "14");
});

testCase(2, function () {
checkEval(String(12n ^ 10n), "6");
});

testCase(3, function () {
checkEval(String(~5n), "-6");
});

testCase(4, function () {
checkEval(String(~(-1n)), "0");
});

testCase(5, function () {
checkEval(String(1n << 64n), "18446744073709551616");
});

testCase(6, function () {
checkEval(String(16n >> 2n), "4");
});

testCase(7, function () {
checkEval(String(-16n >> 2n), "-4");
});

testCase(8, function () {
checkEval(String(1n >> 100n), "0");
});

testCase(9, function () {
checkEval(String(-1n >> 100n), "-1");
});

testCase(10, function () {
checkEval(String(1n << -1n), "0");
});

testCase(11, function () {
checkEval(String(4n >> -1n), "8");
});

testCase(12, function () {
checkEval(String(1n >> {valueOf() { return 1n }}), "0");
});

testCase(13, function () {
checkEval((0, eval)("try { 1n << 1 } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(14, function () {
checkEval((0, eval)("try { 1 & 1n } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(15, function () {
checkEval((0, eval)("try { 1n >>> 1n } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(16, function () {
checkEval(String(12 & 10) + "," + String(1 << 31) + "," + String(-1 >>> 0), "8,-2147483648,4294967295");
});

;__ce.end(undefined);
