/*---
description: njs unit::test_9
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(undefined == undefined, "true");
});

testCase(1, function () {
checkEval(undefined != undefined, "false");
});

testCase(2, function () {
checkEval(undefined === undefined, "true");
});

testCase(3, function () {
checkEval(undefined !== undefined, "false");
});

testCase(4, function () {
checkEval(undefined < undefined, "false");
});

testCase(5, function () {
checkEval(undefined < null, "false");
});

testCase(6, function () {
checkEval(undefined < false, "false");
});

testCase(7, function () {
checkEval(undefined < true, "false");
});

testCase(8, function () {
checkEval(undefined < 0, "false");
});

testCase(9, function () {
checkEval(undefined < NaN, "false");
});

testCase(10, function () {
checkEval(undefined < -Infinity, "false");
});

testCase(11, function () {
checkEval(undefined < Infinity, "false");
});

testCase(12, function () {
checkEval(undefined < 'undefined', "false");
});

testCase(13, function () {
checkEval(undefined < '1', "false");
});

testCase(14, function () {
checkEval(undefined < [1], "false");
});

;__ce.end(undefined);
