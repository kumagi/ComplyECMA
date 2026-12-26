/*---
description: njs unit::very_long_test_under_MSAN_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('ab'.replace(/q*/g, 'X'), "XaXbX");
});

testCase(1, function () {
checkEval('ab'.replaceAll(/q*/g, 'X'), "XaXbX");
});

testCase(2, function () {
checkEval('αβ'.replace(/q*/g, 'X'), "XαXβX");
});

testCase(3, function () {
checkEval('αβ'.replaceAll(/q*/g, 'X'), "XαXβX");
});

testCase(4, function () {
checkEval('αβ'.replace(/(q)*/g, 'X'), "XαXβX");
});

testCase(5, function () {
checkEval('αβ'.replaceAll(/(q)*/g, 'X'), "XαXβX");
});

testCase(6, function () {
checkEval('αβ'.replace(/q*/g, 'γ'), "γαγβγ");
});

testCase(7, function () {
checkEval('αβ'.replaceAll(/q*/g, 'γ'), "γαγβγ");
});

testCase(8, function () {
checkEval(':α:β:γ:'.replace(/:/g, ''), "αβγ");
});

testCase(9, function () {
checkEval(':α:β:γ:'.replaceAll(/:/g, ''), "αβγ");
});

testCase(10, function () {
checkEval(':α:β:γ:'.replace(/[αβγ]/g, ''), "::::");
});

testCase(11, function () {
checkEval(':α:β:γ:'.replaceAll(/[αβγ]/g, ''), "::::");
});

testCase(12, function () {
checkEval('aabbccaa'.replace(/a*/g, ''), "bbcc");
});

testCase(13, function () {
checkEval('aabbccaa'.replaceAll(/a*/g, ''), "bbcc");
});

testCase(14, function () {
checkEval('aabbccaab'.replace(/z*/g, ''), "aabbccaab");
});

;__ce.end(undefined);
