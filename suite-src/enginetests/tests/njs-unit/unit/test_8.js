/*---
description: njs unit::test_8
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(null < 0, "false");
});

testCase(1, function () {
checkEval(null < 1, "true");
});

testCase(2, function () {
checkEval(null < NaN, "false");
});

testCase(3, function () {
checkEval(null < -Infinity, "false");
});

testCase(4, function () {
checkEval(null < Infinity, "true");
});

testCase(5, function () {
checkEval(null < 'null', "false");
});

testCase(6, function () {
checkEval(null < '1', "true");
});

testCase(7, function () {
checkEval(null < [1], "true");
});

testCase(8, function () {
checkEval(null < ({}), "false");
});

testCase(9, function () {
var a = { valueOf: function() { return 1 } };     checkEval(null < a, "true");
});

testCase(10, function () {
var a = { valueOf: function() { return 'null' } };checkEval(null < a, "false");
});

testCase(11, function () {
var a = { valueOf: function() { return '1' } };   checkEval(null < a, "true");
});

;__ce.end(undefined);
