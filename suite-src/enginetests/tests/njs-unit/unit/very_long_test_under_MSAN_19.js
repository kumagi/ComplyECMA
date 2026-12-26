/*---
description: njs unit::very_long_test_under_MSAN_19
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('123456'.match(45), "45");
});

testCase(1, function () {
checkEval('123456'.match(String(45)), "45");
});

testCase(2, function () {
checkEval('123456'.match(Number('45')), "45");
});

testCase(3, function () {
var r = { toString: function() { return '45' } };checkEval('123456'.match(r), "45");
});

testCase(4, function () {
var r = { toString: function() { return 45 } };checkEval('123456'.match(r), "45");
});

testCase(5, function () {
checkThrows("TypeError", function () {
var r = { toString: function() { return /45/ } };'123456'.match(r)
});
});

testCase(6, function () {
var r = { toString: function() { return /34/ },          valueOf:  function() { return 45 } };checkEval('123456'.match(r), "45");
});

testCase(7, function () {
checkEval(''.match(/^$/), "");
});

testCase(8, function () {
checkEval(''.match(/^$/g), "");
});

testCase(9, function () {
checkEval(JSON.stringify('abc'.match(/^./g)), "[\"a\"]");
});

testCase(10, function () {
checkEval(JSON.stringify('a\nb'.match(/^./gm)), "[\"a\",\"b\"]");
});

testCase(11, function () {
checkEval('a a'.match(/\b/g).length, "4");
});

testCase(12, function () {
checkEval(JSON.stringify('a'.match(/$/g)), "[\"\"]");
});

testCase(13, function () {
checkEval(JSON.stringify('ab'.match(/(?=b)/g)), "[\"\"]");
});

testCase(14, function () {
checkEval('abc abc abc'.match('abc'), "abc");
});

;__ce.end(undefined);
