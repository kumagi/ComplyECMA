/*---
description: njs unit::test_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1 - undefined, "NaN");
});

testCase(1, function () {
checkEval(1 - '', "1");
});

testCase(2, function () {
checkEval(undefined - undefined, "NaN");
});

testCase(3, function () {
checkEval('A'.toString(), "A");
});

testCase(4, function () {
var a = { valueOf: function() { return 1 } };   checkEval(~a, "-2");
});

testCase(5, function () {
var a = { valueOf: function() { return '1' } }; checkEval(~a, "-2");
});

testCase(6, function () {
checkEval(1 || 2, "1");
});

testCase(7, function () {
var a = 1; 1 || (a = 2); checkEval(a, "1");
});

testCase(8, function () {
var x; x = 0 || x; checkEval(x, "undefined");
});

testCase(9, function () {
var x; x = 1 && x; checkEval(x, "undefined");
});

testCase(10, function () {
checkEval(1 || 2 || 3, "1");
});

testCase(11, function () {
checkEval(1 || (2 + 2) || 3, "1");
});

testCase(12, function () {
checkEval(1 && 2, "2");
});

testCase(13, function () {
checkEval(1 && 2 && 3, "3");
});

testCase(14, function () {
var a = 1; 0 && (a = 2); checkEval(a, "1");
});

;__ce.end(undefined);
