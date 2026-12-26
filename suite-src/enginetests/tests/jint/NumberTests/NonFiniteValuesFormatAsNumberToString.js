/*---
description: jint NumberTests::NonFiniteValuesFormatAsNumberToString
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Number.prototype.toFixed.call(NaN), "NaN");
});

testCase(1, function () {
checkEval(Number.prototype.toFixed.call(Infinity), "Infinity");
});

testCase(2, function () {
checkEval(Number.prototype.toFixed.call(-Infinity), "-Infinity");
});

testCase(3, function () {
checkEval(Number.prototype.toExponential.call(new Number(Infinity)), "Infinity");
});

testCase(4, function () {
checkEval(Number.prototype.toPrecision.call(new Number(-Infinity), 3), "-Infinity");
});

;__ce.end(undefined);
