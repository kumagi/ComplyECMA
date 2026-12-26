/*---
description: njs unit::very_long_test_under_MSAN_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var r = 'α'.padStart(32).replaceAll('', 'z'); checkEval([r, r.length], "z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z z zαz,65");
});

testCase(1, function () {
checkEval('abc'.replace('b', (m, o, s) => `|${s}|${o}|${m}|`), "a|abc|1|b|c");
});

testCase(2, function () {
checkEval('abcb'.replaceAll('b', (m, o, s) => `|${s}|${o}|${m}|`), "a|abcb|1|b|c|abcb|3|b|");
});

testCase(3, function () {
checkEval('abcdbe'.replace('b', '|$`X$\'|'), "a|aXcdbe|cdbe");
});

testCase(4, function () {
checkEval('abcdbe'.replaceAll('b', '|$`X$\'|'), "a|aXcdbe|cd|abcdXe|e");
});

testCase(5, function () {
var r = 'αβγ'.replace('β', "$'"); checkEval([r, r.length], "αγγ,3");
});

testCase(6, function () {
var r = 'αβγαβγ'.replaceAll('β', "$'"); checkEval([r, r.length], "αγαβγγαγγ,9");
});

testCase(7, function () {
var r = 'αβγ'.replace('β', "$`"); checkEval([r, r.length], "ααγ,3");
});

testCase(8, function () {
var r = 'αβγαβγ'.replaceAll('β', "$`"); checkEval([r, r.length], "ααγααβγαγ,9");
});

testCase(9, function () {
checkEval('ABC'.replace('B', '$<g>'), "A$<g>C");
});

testCase(10, function () {
checkEval('ABCB'.replaceAll('B', '$<g>'), "A$<g>C$<g>");
});

testCase(11, function () {
checkEval('ABC'.replace('B', '$23'), "A$23C");
});

testCase(12, function () {
checkEval('ABBC'.replaceAll('B', '$23'), "A$23$23C");
});

testCase(13, function () {
checkEval('undefined'.replace(void 0, 'x'), "x");
});

testCase(14, function () {
checkEval('undefinedundefined'.replaceAll(void 0, 'x'), "xx");
});

;__ce.end(undefined);
