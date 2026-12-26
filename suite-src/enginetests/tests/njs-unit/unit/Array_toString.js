/*---
description: njs unit::Array_toString
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([1, 2].toString('-'), "1,2");
});

testCase(1, function () {
checkEval([1, [2, 3]].toString(0), "1,2,3");
});

testCase(2, function () {
checkEval([1, 2].toString({toString() {throw 'unexpected'}}), "1,2");
});

testCase(3, function () {
var a = [1, 2];a.join = function() {return [this === a, arguments.length]};checkEval(a.toString('-', 42), "true,0");
});

testCase(4, function () {
checkEval(Array.prototype.toString.call({join: function() {return arguments.length}}, '-', 42), "0");
});

testCase(5, function () {
checkEval(new Uint8Array([1, 2]).toString('-'), "1,2");
});

testCase(6, function () {
var a = new Uint8Array([1, 2]);a.join = function() {return [this === a, arguments.length]};checkEval(a.toString('-', 42), "true,0");
});

testCase(7, function () {
var a = [1,2,3]; a.join = 'NO';Object.prototype.toString = function () { return 'A' }; checkEval(a, "[object Array]");
});

testCase(8, function () {
checkEval(Array.prototype.toString.call(1), "[object Number]");
});

testCase(9, function () {
checkEval(Array.prototype.toString.call('abc'), "[object String]");
});

;__ce.end(undefined);
