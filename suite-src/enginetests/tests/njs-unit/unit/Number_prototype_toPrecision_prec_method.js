/*---
description: njs unit::Number_prototype_toPrecision_prec_method
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Array(4).fill().map((n, i) => i+1).map((v)=>(1/7).toPrecision(v)), "0.1,0.14,0.143,0.1429");
});

testCase(1, function () {
checkEval(Array(4).fill().map((n, i) => i+1).map((v)=>(0).toPrecision(v)), "0,0.0,0.00,0.000");
});

testCase(2, function () {
checkEval(Array(4).fill().map((n, i) => i+1).map((v)=>(1/2).toPrecision(v)), "0.5,0.50,0.500,0.5000");
});

testCase(3, function () {
checkEval(Array(6).fill().map((n, i) => i+2).map((v)=>(1/v).toPrecision(5)), "0.50000,0.33333,0.25000,0.20000,0.16667,0.14286");
});

testCase(4, function () {
checkEval(Array(6).fill().map((n, i) => i+2).map((v)=>(1/(v*100)).toPrecision(5)), "0.0050000,0.0033333,0.0025000,0.0020000,0.0016667,0.0014286");
});

testCase(5, function () {
checkEval(Array(6).fill().map((n, i) => i+1).map((v)=>(10*v/7).toPrecision(5)), "1.4286,2.8571,4.2857,5.7143,7.1429,8.5714");
});

testCase(6, function () {
checkEval(Array(6).fill().map((n, i) => i+1).map((v)=>(v/3).toPrecision(5)), "0.33333,0.66667,1.0000,1.3333,1.6667,2.0000");
});

testCase(7, function () {
checkEval(Array(6).fill().map((n, i) => i+1).map((v)=>((Math.pow(-1,v))*(2*v)/3).toPrecision(5)), "-0.66667,1.3333,-2.0000,2.6667,-3.3333,4.0000");
});

testCase(8, function () {
checkEval(Array(12).fill().map((n, i) => i-3).map((v)=>(2**v).toPrecision(6)), "0.125000,0.250000,0.500000,1.00000,2.00000,4.00000,8.00000,16.0000,32.0000,64.0000,128.000,256.000");
});

testCase(9, function () {
checkEval(Array(5).fill().map((n, i) => i+16).map((v)=>(4.1).toPrecision(v)), "4.100000000000000,4.0999999999999996,4.09999999999999964,4.099999999999999645,4.0999999999999996447");
});

testCase(11, function () {
checkEval(Array(3).fill().map((n, i) => i + 32).map((v)=>(2**(v)+0.1).toPrecision(10)), "4294967296,8589934592,1.717986918e+10");
});

testCase(12, function () {
checkEval((1/7).toPrecision(100), "0.1428571428571428492126926812488818541169166564941406250000000000000000000000000000000000000000000000");
});

testCase(13, function () {
checkEval((2**128).toPrecision(40), "340282366920938463463374607431768211456.0");
});

testCase(14, function () {
checkEval((2**128).toPrecision(1), "3e+38");
});

;__ce.end(undefined);
