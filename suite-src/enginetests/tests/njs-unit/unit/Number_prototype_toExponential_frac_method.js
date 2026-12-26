/*---
description: njs unit::Number_prototype_toExponential_frac_method
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array(3).fill().map((n, i) => i + 1).map((v)=>(0).toExponential(v)), "0.0e+0,0.00e+0,0.000e+0");
});

testCase(1, function () {
checkEval(Array(6).fill().map((n, i) => i + 1).map((v)=>((Math.pow(-1,v))*(2*v)/3).toExponential(5)), "-6.66667e-1,1.33333e+0,-2.00000e+0,2.66667e+0,-3.33333e+0,4.00000e+0");
});

testCase(3, function () {
checkEval(1.7976931348623157e+308.toExponential(), "1.7976931348623157e+308");
});

testCase(4, function () {
checkEval((1/7).toExponential(100), "1.4285714285714284921269268124888185411691665649414062500000000000000000000000000000000000000000000000e-1");
});

testCase(5, function () {
var v = 1.7976931348623157e+308; checkEval(Number(v.toExponential()) == v, "true");
});

testCase(6, function () {
checkThrows("RangeError", function () {
(123).toExponential(-1)
});
});

testCase(7, function () {
checkEval((123).toExponential(2.4), "1.23e+2");
});

testCase(8, function () {
checkThrows("RangeError", function () {
(123).toExponential(101)
});
});

testCase(9, function () {
checkEval([2**10000,-(2**10000),NaN].map((v)=>v.toExponential()), "Infinity,-Infinity,NaN");
});

testCase(10, function () {
checkEval([2**10000,-(2**10000),NaN].map((v)=>v.toExponential(1000)), "Infinity,-Infinity,NaN");
});

testCase(11, function () {
checkThrows("TypeError", function () {
Number.prototype.toExponential.call('12')
});
});

;__ce.end(undefined);
