/*---
description: go-quickjs TestComparison
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(1 < 2, "true");
});

testCase(1, function () {
checkEval(2 <= 2, "true");
});

testCase(2, function () {
checkEval(3 > 4, "false");
});

testCase(3, function () {
checkEval(1 === 1, "true");
});

testCase(4, function () {
checkEval(1 === '1', "false");
});

testCase(5, function () {
checkEval(1 == '1', "true");
});

testCase(6, function () {
checkEval(null == undefined, "true");
});

testCase(7, function () {
checkEval(null === undefined, "false");
});

testCase(8, function () {
checkEval(NaN === NaN, "false");
});

testCase(9, function () {
checkEval(NaN < 1, "false");
});

testCase(10, function () {
checkEval(NaN >= 1, "false");
});

testCase(11, function () {
checkEval("10" < "9", "true");
});

testCase(12, function () {
checkEval(10 < 9, "false");
});

;__ce.end(undefined);
