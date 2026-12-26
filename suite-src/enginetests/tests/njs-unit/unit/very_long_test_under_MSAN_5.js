/*---
description: njs unit::very_long_test_under_MSAN_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('12345'.replace(3, () => 0), "12045");
});

testCase(1, function () {
checkEval('123435'.replaceAll(3, () => 0), "120405");
});

testCase(2, function () {
var r = new String('undefined').replace(x, Function('return arguments[1]+42;')); var x; checkEval(r, "42");
});

testCase(3, function () {
var r = new String('undefined undefined').replaceAll(x, Function('return arguments[1]+42;')); var x; checkEval(r, "42 52");
});

testCase(4, function () {
checkThrows("TypeError", function () {
'123'.replace(3, function() { return {toString: ()=>({})}; })
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
'123'.replaceAll(3, function() { return {toString: ()=>({})}; })
});
});

testCase(6, function () {
checkEval('12345'.replace(3, () => ({toString: () => 'aaaa'})), "12aaaa45");
});

testCase(7, function () {
checkEval('123435'.replaceAll(3, () => ({toString: () => 'aaaa'})), "12aaaa4aaaa5");
});

testCase(10, function () {
checkEval('abc'.replace(/a/, 'X'), "Xbc");
});

testCase(11, function () {
checkThrows("TypeError", function () {
'abc'.replaceAll(/a/, 'X')
});
});

testCase(12, function () {
checkEval('abac'.replaceAll(/a/g, 'X'), "XbXc");
});

testCase(13, function () {
checkEval('abccd'.replace(/c/, 'X'), "abXcd");
});

testCase(14, function () {
checkEval('abccd'.replaceAll(/c/g, 'X'), "abXXd");
});

;__ce.end(undefined);
