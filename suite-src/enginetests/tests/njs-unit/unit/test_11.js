/*---
description: njs unit::test_11
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval([] > [], "false");
});

testCase(1, function () {
checkEval([] >= [], "true");
});

testCase(2, function () {
checkEval([] <= [], "true");
});

testCase(3, function () {
checkEval(({}) === ({}), "false");
});

testCase(4, function () {
checkEval(({}) !== ({}), "true");
});

testCase(5, function () {
checkEval(({}) == ({}), "false");
});

testCase(6, function () {
checkEval(({}) != ({}), "true");
});

testCase(7, function () {
checkEval(({}) > ({}), "false");
});

testCase(8, function () {
checkEval(({}) <= ({}), "true");
});

testCase(9, function () {
checkEval(({}) >= ({}), "true");
});

testCase(10, function () {
checkEval([0] == ({}), "false");
});

testCase(11, function () {
checkEval([0] != ({}), "true");
});

testCase(12, function () {
checkEval([0] <= ({}), "true");
});

testCase(13, function () {
checkEval([0] >= ({}), "false");
});

testCase(14, function () {
checkEval(new String('1') > new Number(1), "false");
});

;__ce.end(undefined);
