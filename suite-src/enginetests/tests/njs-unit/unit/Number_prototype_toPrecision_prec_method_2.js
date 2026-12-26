/*---
description: njs unit::Number_prototype_toPrecision_prec_method_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((2**128).toPrecision(2), "3.4e+38");
});

testCase(1, function () {
checkThrows("RangeError", function () {
(123).toPrecision(0)
});
});

testCase(2, function () {
checkEval((123).toPrecision(2.4), "1.2e+2");
});

testCase(3, function () {
checkThrows("RangeError", function () {
(123).toPrecision(101)
});
});

testCase(4, function () {
checkEval((2**10000).toPrecision(), "Infinity");
});

testCase(5, function () {
checkEval((-(2**10000)).toPrecision(), "-Infinity");
});

testCase(6, function () {
var v = parseFloat('9'.repeat(98));checkEval([98,100].map(p=>v.toPrecision(p).length), "98,101");
});

testCase(7, function () {
checkEval((-0).toPrecision(2), "0.0");
});

testCase(8, function () {
checkEval(NaN.toPrecision(), "NaN");
});

testCase(9, function () {
checkEval(NaN.toPrecision(0), "NaN");
});

testCase(10, function () {
checkEval((10**22).toPrecision(), "1e+22");
});

testCase(11, function () {
checkThrows("TypeError", function () {
Number.prototype.toPrecision.call('12')
});
});

testCase(12, function () {
checkEval((1000000000000000128).toString(), "1000000000000000100");
});

testCase(13, function () {
checkEval((1000000000000000128).toFixed(0), "1000000000000000128");
});

testCase(14, function () {
checkEval((1e21).toFixed(1), "1e+21");
});

;__ce.end(undefined);
