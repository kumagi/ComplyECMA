/*---
description: jint StringTests::LocaleTailoredCasingIsPreserved
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval('i'.toLocaleUpperCase('tr'), "İ");
});

testCase(1, function () {
checkEval('i'.toLocaleUpperCase('tr-TR'), "İ");
});

testCase(2, function () {
checkEval('i'.toLocaleUpperCase('az'), "İ");
});

testCase(3, function () {
checkEval('I'.toLocaleLowerCase('tr'), "ı");
});

testCase(4, function () {
checkEval('I'.toLocaleLowerCase('az'), "ı");
});

testCase(5, function () {
checkEval('İ'.toLocaleLowerCase('tr'), "i");
});

testCase(6, function () {
checkEval('İ'.toLocaleLowerCase('und'), "i̇");
});

;__ce.end(undefined);
