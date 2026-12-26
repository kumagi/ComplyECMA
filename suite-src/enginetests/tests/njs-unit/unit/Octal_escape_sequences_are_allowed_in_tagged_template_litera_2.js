/*---
description: njs unit::Octal_escape_sequences_are_allowed_in_tagged_template_litera_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 'abc'; checkEval(a['length'], "3");
});

testCase(1, function () {
var a = 'абв'; checkEval(a.length, "3");
});

testCase(2, function () {
var a = 'abc' + 'абв'; checkEval(a.length, "6");
});

testCase(3, function () {
var a = 'abc' + 1 + 'абв'; checkEval(a +' '+ a.length, "abc1абв 7");
});

testCase(4, function () {
var a = 1; checkEval(a.length, "undefined");
});

testCase(5, function () {
var a = 'abc'; checkEval(a.concat('абв', 123), "abcабв123");
});

testCase(6, function () {
checkEval(''.concat.call(0, 1, 2, 3, 4, 5, 6, 7, 8, 9), "0123456789");
});

testCase(7, function () {
checkEval(''.concat.apply(0, [1, 2, 3, 4, 5, 6, 7, 8, 9]), "0123456789");
});

testCase(8, function () {
var f = ''.concat.bind(0, 1, 2, 3, 4); checkEval(f(5, 6, 7, 8, 9), "0123456789");
});

testCase(9, function () {
var f = ''.concat.bind(0, 1, 2, 3, 4); checkEval(f(Math.sqrt(25)), "012345");
});

testCase(10, function () {
var f = String.prototype.concat.bind(0, 1); checkEval(f(2), "012");
});

testCase(11, function () {
var f = Function.prototype.call.bind                            (String.prototype.concat, 0, 1);checkEval(f(2), "012");
});

testCase(12, function () {
var f = String.prototype.concat.bind(0, 1);var o = { toString: f }; checkEval(o, "01");
});

testCase(13, function () {
checkEval(''.concat.bind(0, 1, 2, 3, 4).call(5, 6, 7, 8, 9), "012346789");
});

testCase(14, function () {
checkEval(''.concat.bind(0, 1, 2, 3, 4).apply(5,[6, 7, 8, 9]), "012346789");
});

;__ce.end(undefined);
