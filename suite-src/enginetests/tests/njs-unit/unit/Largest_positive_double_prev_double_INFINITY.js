/*---
description: njs unit::Largest_positive_double_prev_double_INFINITY
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1.7976931348623157E+308.toString(2) == ('1'.repeat(53) + '0'.repeat(971)), "true");
});

testCase(1, function () {
checkEval(Array(5).fill().map((n, i) => i + 10).map((v)=>(1.2312313132).toString(v)), "1.2312313132,1.25a850416057383,1.293699002749414,1.3010274cab0288,1.3346da6d5d455c");
});

testCase(3, function () {
checkEval((900.1).toFixed(1), "900.1");
});

testCase(4, function () {
checkEval((0).toFixed(0), "0");
});

testCase(5, function () {
checkEval((0).toFixed(3), "0.000");
});

testCase(6, function () {
checkEval((7).toFixed(), "7");
});

testCase(7, function () {
checkEval((7).toFixed(0), "7");
});

testCase(8, function () {
checkEval((7).toFixed(2), "7.00");
});

testCase(9, function () {
checkEval((-900.1).toFixed(3.3), "-900.100");
});

testCase(10, function () {
checkEval((900.123).toFixed(5), "900.12300");
});

testCase(11, function () {
checkEval((1/3).toFixed(5), "0.33333");
});

testCase(12, function () {
checkEval((new Number(1/3)).toFixed(5), "0.33333");
});

testCase(13, function () {
checkEval((1/3).toFixed({toString(){return '5'}}), "0.33333");
});

testCase(14, function () {
checkEval((1/3).toFixed(100), "0.3333333333333333148296162562473909929394721984863281250000000000000000000000000000000000000000000000");
});

;__ce.end(undefined);
