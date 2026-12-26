/*---
description: njs unit::very_long_test_under_MSAN_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc'.replace('b', 'X'), "aXc");
});

testCase(1, function () {
checkEval('abc'.replaceAll('b', 'X'), "aXc");
});

testCase(2, function () {
checkEval(('a'.repeat(33) + 'bb').replace('bb', 'CC').slice(31), "aaCC");
});

testCase(3, function () {
checkEval(('a'.repeat(33) + 'bb').replaceAll('b', 'C').slice(31), "aaCC");
});

testCase(4, function () {
var r = 'abc'.replace('c', 'X'); checkEval([r, r.length], "abX,3");
});

testCase(5, function () {
var r = 'acbc'.replaceAll('c', 'X'); checkEval([r, r.length], "aXbX,4");
});

testCase(6, function () {
var r = 'αβγ'.replace('α', 'X'); checkEval([r, r.length], "Xβγ,3");
});

testCase(7, function () {
var r = 'αβαγα'.replaceAll('α', 'X'); checkEval([r, r.length], "XβXγX,5");
});

testCase(8, function () {
var r = 'αβγ'.replace('β', 'X'); checkEval([r, r.length], "αXγ,3");
});

testCase(9, function () {
var r = 'αβγ'.replaceAll('β', 'X'); checkEval([r, r.length], "αXγ,3");
});

testCase(10, function () {
var r = 'αβγ'.replace('γ', 'X'); checkEval([r, r.length], "αβX,3");
});

testCase(11, function () {
var r = 'αβγγ'.replaceAll('γ', 'X'); checkEval([r, r.length], "αβXX,4");
});

testCase(12, function () {
var r = 'αβγ'.replace('', 'X'); checkEval([r, r.length], "Xαβγ,4");
});

testCase(13, function () {
var r = 'αβγ'.replaceAll('', 'X'); checkEval([r, r.length], "XαXβXγX,7");
});

testCase(14, function () {
var r = ''.replaceAll('', 'z'); checkEval([r, r.length], "z,1");
});

;__ce.end(undefined);
