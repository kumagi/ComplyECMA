/*---
description: njs unit::Object_create_12
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.hasOwn('abc', '3'), "false");
});

testCase(1, function () {
checkEval(Object.hasOwn('abc', 'length'), "true");
});

testCase(2, function () {
checkEval(Object.hasOwn([1,2], '0'), "true");
});

testCase(3, function () {
checkEval(Object.hasOwn([,2], '0'), "false");
});

testCase(4, function () {
checkEval(Object.hasOwn([,2], '1'), "true");
});

testCase(5, function () {
checkEval(Object.hasOwn([], 'length'), "true");
});

testCase(6, function () {
var s = Symbol('test'); var o = {}; o[s] = 1; checkEval(Object.hasOwn(o, s), "true");
});

testCase(7, function () {
var s1 = Symbol('test'); var s2 = Symbol('test'); var o = {}; o[s1] = 1; checkEval(Object.hasOwn(o, s2), "false");
});

testCase(8, function () {
checkEval(Object.hasOwn({}, Symbol.iterator), "false");
});

testCase(9, function () {
checkThrows("TypeError", function () {
Object.hasOwn()
});
});

testCase(10, function () {
checkEval(Object.hasOwn({}), "false");
});

testCase(11, function () {
var o = {}; checkEval(Object.hasOwn(o), "false");
});

testCase(12, function () {
checkEval(Object.hasOwn.length, "2");
});

testCase(13, function () {
checkEval(Object.hasOwn.name, "hasOwn");
});

testCase(14, function () {
var o = {};checkEval(Object.defineProperty(o, 'a', {get:undefined, set:undefined}).a, "undefined");
});

;__ce.end(undefined);
