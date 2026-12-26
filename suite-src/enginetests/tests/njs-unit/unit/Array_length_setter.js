/*---
description: njs unit::Array_length_setter
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("RangeError", function () {
[].length = {}
});
});

testCase(1, function () {
checkEval([].length = 2**32 - 1, "4294967295");
});

testCase(2, function () {
var a = []; a.length = 2**32 - 1; checkEval(a.length, "4294967295");
});

testCase(3, function () {
checkEval([].length = 3e9, "3000000000");
});

testCase(4, function () {
var a = []; Object.defineProperty(a, 'length',{value: 2**32 - 1}); checkEval(a.length, "4294967295");
});

testCase(5, function () {
checkThrows("RangeError", function () {
[].length = 2**32
});
});

testCase(6, function () {
checkThrows("RangeError", function () {
[].length = 2**32 + 1
});
});

testCase(7, function () {
checkThrows("RangeError", function () {
[].length = -1
});
});

testCase(8, function () {
var a = [1];checkEval(typeof (a.length = '') == 'string' && a.length == 0, "true");
});

testCase(9, function () {
var a = [1]; checkEval(typeof (a.length = Object(2)) == 'object' && a.length == 2, "true");
});

testCase(10, function () {
var a = [1]; checkEval(typeof (a.length = Object('2')) == 'object', "true");
});

testCase(11, function () {
var a = [1]; a.length = { valueOf: () => 2 }; checkEval(a.length == 2, "true");
});

testCase(12, function () {
var a = [1]; a.length = { toString: () => '2' }; checkEval(a.length == 2, "true");
});

testCase(13, function () {
var a = []; a.length = 0; checkEval(JSON.stringify(a), "[]");
});

testCase(14, function () {
var a = []; a.length = 1; checkEval(JSON.stringify(a), "[null]");
});

;__ce.end(undefined);
