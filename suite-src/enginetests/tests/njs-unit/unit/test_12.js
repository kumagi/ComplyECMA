/*---
description: njs unit::test_12
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(new Boolean(true) > '1', "false");
});

testCase(1, function () {
checkEval('0' >= new Number(1), "false");
});

testCase(2, function () {
checkEval('1' >= new Number(1), "true");
});

testCase(3, function () {
checkEval(new String('1') < new Number(1), "false");
});

testCase(4, function () {
checkEval(new Boolean(true) < '1', "false");
});

testCase(5, function () {
checkEval(new String('1') <= new Number(1), "true");
});

testCase(6, function () {
checkEval(new Boolean(true) <= '1', "true");
});

testCase(7, function () {
checkEval('-1' < {valueOf: function() {return -2}}, "false");
});

testCase(8, function () {
checkThrows("TypeError", function () {
new 0[isNaN]
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
new 0[undefined]
});
});

testCase(10, function () {
var a; checkEval(a = 1 ? 2 : 3, "2");
});

testCase(11, function () {
var a; checkEval(a = 1 ? 2 : 3 ? 4 : 5, "2");
});

testCase(12, function () {
var a; checkEval(a = 0 ? 2 : 3 ? 4 : 5, "4");
});

testCase(13, function () {
checkEval(0 ? 2 ? 3 : 4 : 5, "5");
});

testCase(14, function () {
checkEval(1 ? 2 ? 3 : 4 : 5, "3");
});

;__ce.end(undefined);
