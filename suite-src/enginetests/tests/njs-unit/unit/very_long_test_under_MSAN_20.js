/*---
description: njs unit::very_long_test_under_MSAN_20
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('abc abc abc'.match(/abc/), "abc");
});

testCase(1, function () {
checkEval('abc abc abc'.match(/abc/g), "abc,abc,abc");
});

testCase(2, function () {
checkEval('abc ABC aBc'.match(/abc/ig), "abc,ABC,aBc");
});

testCase(3, function () {
var a = 'α'.match(/α/g)[0] + 'α';checkEval(a +' '+ a.length, "αα 2");
});

testCase(4, function () {
checkEval(('β' + 'α'.repeat(33) +'β').match(/α+/g)[0][32], "α");
});

testCase(5, function () {
checkEval('abc'.split(), "abc");
});

testCase(6, function () {
checkEval('abc'.split(undefined), "abc");
});

testCase(7, function () {
checkEval(''.split('').length, "0");
});

testCase(8, function () {
checkEval('abc'.split(''), "a,b,c");
});

testCase(9, function () {
checkEval('αβγ'.split(''), "α,β,γ");
});

testCase(10, function () {
checkEval('囲碁織'.split(''), "囲,碁,織");
});

testCase(12, function () {
checkEval('囲α碁α織'.split('α'), "囲,碁,織");
});

testCase(13, function () {
checkEval('a'.repeat(16).split('a'.repeat(15)), ",a");
});

testCase(14, function () {
checkEval(('α'+'β'.repeat(33)).repeat(2).split('α')[1][32], "β");
});

;__ce.end(undefined);
