/*---
description: njs unit::test_13
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1 ? 0 ? 3 : 4 : 5, "4");
});

testCase(1, function () {
checkEval((1 ? 0 : 3) ? 4 : 5, "5");
});

testCase(2, function () {
var a; checkEval(a = (1 + 2) ? 2 ? 3 + 4 : 5 : 6, "7");
});

testCase(3, function () {
var a; checkEval(a = (1 ? 2 : 3) + 4, "6");
});

testCase(4, function () {
var a, b; checkEval(a = 1 ? b = 2 + 4 : b = 3, "6");
});

testCase(5, function () {
var a; checkEval(a = 1 ? [1,2] : [], "1,2");
});

testCase(6, function () {
var a = { valueOf: function() { return 1 } };   checkEval(+a, "1");
});

testCase(7, function () {
var a = { valueOf: function() { return '1' } }; checkEval(+a, "1");
});

testCase(8, function () {
var a = { valueOf: function() { return 1 } };   checkEval(-a, "-1");
});

testCase(9, function () {
var a = { valueOf: function() { return '1' } }; checkEval(-a, "-1");
});

testCase(10, function () {
var a = 1;   checkEval(++a, "2");
});

testCase(11, function () {
var a = '1'; checkEval(++a, "2");
});

testCase(12, function () {
var a = [1]; checkEval(++a, "2");
});

testCase(13, function () {
var a = {};  checkEval(++a, "NaN");
});

testCase(14, function () {
var a = [1,2,3]; var b = 1; b = ++a[b]; checkEval(b + ' '+ a, "3 1,3,3");
});

;__ce.end(undefined);
