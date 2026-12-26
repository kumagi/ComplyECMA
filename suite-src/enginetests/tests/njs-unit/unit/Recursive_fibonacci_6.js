/*---
description: njs unit::Recursive_fibonacci_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String.prototype.concat.apply('a',{length: {valueOf: () => 2}, 0:'b', 1:'c'}), "abc");
});

testCase(1, function () {
var o = {0:'b', 1:'c'}; Object.defineProperty(o, 'length', {get: () => 2});checkEval(String.prototype.concat.apply('a', o), "abc");
});

testCase(3, function () {
checkThrows("TypeError", function () {
''.concat.call()
});
});

testCase(4, function () {
checkEval(''.concat.call('a', 'b', 'c'), "abc");
});

testCase(5, function () {
checkEval(''.concat.call('a'), "a");
});

testCase(6, function () {
checkEval(''.concat.call('a', [ 'b', 'c' ]), "ab,c");
});

testCase(7, function () {
checkEval(''.concat.call('a', [ 'b', 'c' ], 'd'), "ab,cd");
});

testCase(8, function () {
checkThrows("TypeError", function () {
''.concat.apply()
});
});

testCase(9, function () {
checkEval(''.concat.apply('a'), "a");
});

testCase(10, function () {
checkThrows("TypeError", function () {
''.concat.apply('a', 'b')
});
});

testCase(11, function () {
checkEval(''.concat.apply('a', [ 'b', 'c' ]), "abc");
});

testCase(12, function () {
checkEval(''.concat.apply('a', [ 'b', 'c' ], 'd'), "abc");
});

testCase(13, function () {
checkEval(''.concat.apply('', Array(128).fill(1.23456789123e14)) == '123456789123000'.repeat(128), "true");
});

testCase(14, function () {
checkEval(''.concat.apply('', Array(128).fill(0).map((v,i)=>Math.log2(i))).startsWith('-Infinity'), "true");
});

;__ce.end(undefined);
