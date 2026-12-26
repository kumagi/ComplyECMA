/*---
description: njs unit::Object_create_11
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('s'.hasOwnProperty('0'), "true");
});

testCase(1, function () {
checkEval('s'.hasOwnProperty('1'), "false");
});

testCase(2, function () {
checkEval(Object.hasOwnProperty('hasOwnProperty'), "false");
});

testCase(3, function () {
checkEval(Object.prototype.hasOwnProperty('hasOwnProperty'), "true");
});

testCase(4, function () {
var o = {a:1}; checkEval(Object.hasOwn(o, 'a'), "true");
});

testCase(5, function () {
var o = Object.create({a:2}); checkEval(Object.hasOwn(o, 'a'), "false");
});

testCase(6, function () {
var o = {a:1}; checkEval(Object.hasOwn(o, 'b'), "false");
});

testCase(7, function () {
var o = Object.create(null); o.a = 1; checkEval(Object.hasOwn(o, 'a'), "true");
});

testCase(8, function () {
var o = Object.create(null); checkEval(Object.hasOwn(o, 'hasOwnProperty'), "false");
});

testCase(9, function () {
var o = {hasOwnProperty: 1}; checkEval(Object.hasOwn(o, 'hasOwnProperty'), "true");
});

testCase(10, function () {
var o = {a:1}; o.hasOwnProperty = function(){return false}; checkEval(Object.hasOwn(o, 'a'), "true");
});

testCase(11, function () {
checkThrows("TypeError", function () {
Object.hasOwn(null, 'a')
});
});

testCase(12, function () {
checkThrows("TypeError", function () {
Object.hasOwn(undefined, 'a')
});
});

testCase(13, function () {
checkEval(Object.hasOwn(1, 'toString'), "false");
});

testCase(14, function () {
checkEval(Object.hasOwn('abc', '0'), "true");
});

;__ce.end(undefined);
