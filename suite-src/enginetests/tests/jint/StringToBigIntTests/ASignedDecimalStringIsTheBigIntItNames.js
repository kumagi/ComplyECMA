/*---
description: jint StringToBigIntTests::ASignedDecimalStringIsTheBigIntItNames
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(BigInt('+12'), "12");
});

testCase(1, function () {
checkEval(BigInt('-12'), "-12");
});

testCase(2, function () {
checkEval(BigInt('12'), "12");
});

testCase(3, function () {
checkEval(BigInt('+0'), "0");
});

testCase(4, function () {
checkEval(BigInt('-0'), "0");
});

testCase(5, function () {
checkEval(BigInt('+007'), "7");
});

;__ce.end(undefined);
