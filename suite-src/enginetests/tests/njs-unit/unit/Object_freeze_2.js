/*---
description: njs unit::Object_freeze_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; a[0] = 101; Object.defineProperty(a, 0, {});checkEval(a[0], "101");
});

testCase(1, function () {
checkThrows("TypeError", function () {
var a = Object.freeze([1,2]);Object.defineProperty(a, 'a', {value:1}).a
});
});

testCase(5, function () {
checkEval(Object.defineProperty(function() {}, 'a', {value:1}).a, "1");
});

testCase(6, function () {
checkThrows("TypeError", function () {
var f = Object.freeze(function() {});Object.defineProperty(f, 'a', {value:1}).a
});
});

testCase(10, function () {
checkEval(Object.defineProperty(new Date(''), 'a', {value:1}).a, "1");
});

testCase(11, function () {
checkThrows("TypeError", function () {
var d = Object.freeze(new Date(''));Object.defineProperty(d, 'a', {value:1}).a
});
});

;__ce.end(undefined);
