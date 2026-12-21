/*---
description: go-quickjs TestNumberFormatting
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((100).toPrecision(2), "1.0e+2");
});

testCase(1, function () {
checkEval((123).toPrecision(1), "1e+2");
});

testCase(2, function () {
checkEval((123.456).toPrecision(5), "123.46");
});

testCase(3, function () {
checkEval((1e21).toPrecision(2), "1.0e+21");
});

testCase(4, function () {
checkEval((0).toPrecision(3), "0.00");
});

testCase(5, function () {
checkEval((-1.5).toPrecision(3), "-1.50");
});

testCase(6, function () {
checkEval((0.000001).toPrecision(1), "0.000001");
});

testCase(7, function () {
checkEval((1e-7).toPrecision(3), "1.00e-7");
});

testCase(8, function () {
checkEval((25).toPrecision(1), "3e+1");
});

testCase(9, function () {
checkEval((25).toExponential(0), "3e+1");
});

testCase(10, function () {
checkEval((-0).toExponential(0), "0e+0");
});

testCase(11, function () {
checkEval((-0).toExponential(1), "0.0e+0");
});

testCase(12, function () {
checkEval((123).toExponential(2), "1.23e+2");
});

testCase(13, function () {
checkEval((123).toExponential(), "1.23e+2");
});

testCase(14, function () {
checkEval((1.45).toExponential(1), "1.4e+0");
});

testCase(15, function () {
checkEval((5e-324).toExponential(), "5e-324");
});

testCase(16, function () {
checkEval((1.7976931348623157e308).toPrecision(3), "1.80e+308");
});

testCase(17, function () {
checkEval((-0.00012345).toPrecision(2), "-0.00012");
});

testCase(18, function () {
checkEval((1e21).toFixed(), "1e+21");
});

testCase(19, function () {
checkEval((0.5).toFixed(0), "1");
});

testCase(20, function () {
checkEval((1.5).toFixed(0), "2");
});

testCase(21, function () {
checkEval((2.5).toFixed(0), "3");
});

testCase(22, function () {
checkEval((-1.5).toFixed(0), "-2");
});

testCase(23, function () {
checkEval((1.45).toFixed(1), "1.4");
});

testCase(24, function () {
checkEval((123.456).toFixed(2), "123.46");
});

testCase(25, function () {
checkEval((0).toFixed(2), "0.00");
});

testCase(26, function () {
checkEval((5e-10).toFixed(9), "0.000000001");
});

testCase(27, function () {
checkEval((4e-10).toFixed(9), "0.000000000");
});

testCase(28, function () {
checkEval((1000000000000000128).toFixed(0), "1000000000000000128");
});

testCase(29, function () {
checkEval((-0).toFixed(2), "0.00");
});

testCase(30, function () {
checkEval((-1e-10).toFixed(2), "-0.00");
});

testCase(31, function () {
checkEval((0.125).toFixed(2), "0.13");
});

testCase(32, function () {
checkEval((0.375).toFixed(2), "0.38");
});

testCase(33, function () {
checkEval((1.005).toFixed(2), "1.00");
});

testCase(34, function () {
checkEval((0.125).toPrecision(2), "0.13");
});

testCase(35, function () {
checkEval((125).toPrecision(2), "1.3e+2");
});

testCase(36, function () {
checkEval((1250000).toExponential(1), "1.3e+6");
});

testCase(37, function () {
checkEval((4.5).toExponential(0), "5e+0");
});

testCase(38, function () {
checkEval((0, eval)("try { NaN.toExponential(Symbol()) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(39, function () {
checkEval((0, eval)("try { NaN.toPrecision(Symbol()) } catch (e) { e.constructor.name }"), "TypeError");
});

testCase(40, function () {
checkEval(NaN.toPrecision(1), "NaN");
});

testCase(41, function () {
checkEval(String(Number.parseInt === parseInt) + "," + String(Number.parseFloat === parseFloat), "true,true");
});

;__ce.end(undefined);
