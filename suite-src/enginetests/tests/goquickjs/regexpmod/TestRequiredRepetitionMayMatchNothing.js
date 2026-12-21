/*---
description: go-quickjs TestRequiredRepetitionMayMatchNothing
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(/(a*)b\1+/.exec("baaaac")), "b,");
});

testCase(1, function () {
checkEval(String(/(a*)b\1+/.exec("baaaac").index), "0");
});

testCase(2, function () {
checkEval(String(/(?:)+/.test("")), "true");
});

testCase(3, function () {
checkEval(String(/(a*)+/.exec("aaa")), "aaa,aaa");
});

testCase(4, function () {
checkEval(String(/(a*)*/.exec("b")), ",");
});

testCase(5, function () {
checkEval(String("aaa".replace(/a*/g, "-")), "--");
});

;__ce.end(undefined);
