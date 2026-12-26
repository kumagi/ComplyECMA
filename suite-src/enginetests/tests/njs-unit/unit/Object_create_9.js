/*---
description: njs unit::Object_create_9
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Object.defineProperties(1, {})
});
});

testCase(1, function () {
checkEval(Object.defineProperties(Object.freeze({b:1}), {b:{value:1}}).b, "1");
});

testCase(2, function () {
checkThrows("TypeError", function () {
Object.defineProperties(Object.freeze({b:1}), {b:{value:2}})
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
Object.defineProperties(Object.freeze({b:1}), {c:{value:1}})
});
});

testCase(4, function () {
var o = {a:1}; checkEval(o.hasOwnProperty('a'), "true");
});

testCase(5, function () {
var o = Object.create({a:2}); checkEval(o.hasOwnProperty('a'), "false");
});

testCase(6, function () {
var o = {a:1}; checkEval(o.hasOwnProperty('b'), "false");
});

testCase(7, function () {
var a = []; checkEval(a.hasOwnProperty('0'), "false");
});

testCase(8, function () {
var a = [,,]; checkEval(a.hasOwnProperty('0'), "false");
});

testCase(9, function () {
var a = [3,,]; checkEval(a.hasOwnProperty('0'), "true");
});

testCase(10, function () {
var a = [,4]; checkEval(a.hasOwnProperty('1'), "true");
});

testCase(11, function () {
var a = [3,4]; checkEval(a.hasOwnProperty('2'), "false");
});

testCase(12, function () {
var a = [3,4]; a.one = 1; checkEval(a.hasOwnProperty('one'), "true");
});

testCase(13, function () {
var o = {a:1}; checkEval(o.hasOwnProperty(o), "false");
});

testCase(14, function () {
var o = {a:1}; checkEval(o.hasOwnProperty(1), "false");
});

;__ce.end(undefined);
