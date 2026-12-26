/*---
description: njs unit::test_66
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1/parseInt('-0'), "-Infinity");
});

testCase(1, function () {
checkEval(parseInt('11', new Number(Infinity)) === parseInt('11', Infinity), "true");
});

testCase(2, function () {
checkEval(parseInt('11', Number.POSITIVE_INFINITY), "11");
});

testCase(3, function () {
checkEval(parseFloat.name, "parseFloat");
});

testCase(4, function () {
checkEval(parseFloat.length, "1");
});

testCase(5, function () {
checkEval(parseFloat('12345abc'), "12345");
});

testCase(6, function () {
checkEval(parseFloat(), "NaN");
});

testCase(7, function () {
checkEval(parseFloat(''), "NaN");
});

testCase(8, function () {
checkEval(parseFloat('     	'), "NaN");
});

testCase(9, function () {
checkEval(parseFloat('\u20281'), "1");
});

testCase(10, function () {
checkEval(parseFloat('e11'), "NaN");
});

testCase(11, function () {
checkEval(parseFloat({toString(){return '  1'}}), "1");
});

testCase(12, function () {
checkEval(parseFloat('1e2147483647'), "Infinity");
});

testCase(13, function () {
checkEval(parseFloat('1e-2147483647'), "0");
});

testCase(14, function () {
checkEval(parseFloat('1e-2147483648'), "0");
});

;__ce.end(undefined);
