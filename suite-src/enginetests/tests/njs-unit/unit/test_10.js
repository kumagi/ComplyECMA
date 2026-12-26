/*---
description: njs unit::test_10
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(undefined < ({}), "false");
});

testCase(1, function () {
var a = { valueOf: function() { return 1 } }; checkEval(undefined < a, "false");
});

testCase(2, function () {
var a = { valueOf: function() { return 'undefined' } };checkEval(undefined < a, "false");
});

testCase(3, function () {
var a = { valueOf: function() { return '1' } };checkEval(undefined < a, "false");
});

testCase(4, function () {
checkEval(false < 1, "true");
});

testCase(5, function () {
checkEval(true < 1, "false");
});

testCase(6, function () {
checkEval(-1 < 1, "true");
});

testCase(7, function () {
checkEval(-1 < '1', "true");
});

testCase(8, function () {
checkEval(Infinity < -Infinity, "false");
});

testCase(9, function () {
checkEval(1 < 'abc', "false");
});

testCase(10, function () {
checkEval([] === [], "false");
});

testCase(11, function () {
checkEval([] !== [], "true");
});

testCase(12, function () {
checkEval([] == [], "false");
});

testCase(13, function () {
checkEval([] != [], "true");
});

testCase(14, function () {
checkEval([] < [], "false");
});

;__ce.end(undefined);
