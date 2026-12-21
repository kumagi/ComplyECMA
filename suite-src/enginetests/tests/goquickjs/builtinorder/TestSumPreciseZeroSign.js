/*---
description: go-quickjs TestSumPreciseZeroSign
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(1 / Math.sumPrecise([])), "-Infinity");
});

testCase(1, function () {
checkEval(String(1 / Math.sumPrecise([-0])), "-Infinity");
});

testCase(2, function () {
checkEval(String(1 / Math.sumPrecise([-0, -0])), "-Infinity");
});

testCase(3, function () {
checkEval(String(1 / Math.sumPrecise([-0, 0])), "Infinity");
});

testCase(4, function () {
checkEval(String(1 / Math.sumPrecise([1, -1])), "Infinity");
});

testCase(5, function () {
checkEval(String(Math.sumPrecise([1e20, 0.1, -1e20])), "0.1");
});

;__ce.end(undefined);
