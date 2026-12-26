/*---
description: njs unit::Post_increment
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 1;   checkEval(a++, "1");
});

testCase(1, function () {
var a = '1'; checkEval(a++, "1");
});

testCase(2, function () {
var a = [1]; checkEval(a++, "1");
});

testCase(3, function () {
var a = {};  checkEval(a++, "NaN");
});

testCase(4, function () {
var a = { valueOf: function() { return 1 } };   checkEval(a++, "1");
});

testCase(5, function () {
var a = { valueOf: function() { return '1' } }; checkEval(a++, "1");
});

testCase(6, function () {
var a = { valueOf: function() { return [1] } }; checkEval(a++, "NaN");
});

testCase(7, function () {
var a = { valueOf: function() { return {} } };  checkEval(a++, "NaN");
});

;__ce.end(undefined);
