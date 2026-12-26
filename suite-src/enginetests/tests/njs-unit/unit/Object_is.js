/*---
description: njs unit::Object_is
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(typeof Object.is, "function");
});

testCase(1, function () {
checkEval(Object.is.length == 2, "true");
});

testCase(2, function () {
checkEval(Object.is(), "true");
});

testCase(3, function () {
checkEval([undefined, null, false, NaN, '', Symbol(), {}].map((x) => Object.is(x, x)).every((x) => x === true), "true");
});

testCase(4, function () {
checkEval([null, false, NaN, '', Symbol(), {}].map((x) => Object.is(x) || Object.is(void 0, x)).every((x) => x === false), "true");
});

testCase(5, function () {
checkEval([false, NaN, '', Symbol()].map((x) => Object.is(Object(x), Object(x))).every((x) => x === false), "true");
});

testCase(6, function () {
checkEval(Object.is(0, -0), "false");
});

testCase(7, function () {
checkEval(Object.is(0, null), "false");
});

testCase(8, function () {
checkEval(Object.is(42, '42'), "false");
});

testCase(9, function () {
checkEval(new Date(undefined), "Invalid Date");
});

testCase(10, function () {
checkEval(new Date(Infinity), "Invalid Date");
});

testCase(11, function () {
checkEval(new Date(NaN), "Invalid Date");
});

testCase(12, function () {
checkEval(new Date(1,undefined), "Invalid Date");
});

testCase(13, function () {
checkEval(new Date(1,Infinity), "Invalid Date");
});

testCase(14, function () {
checkEval(new Date(1,NaN), "Invalid Date");
});

;__ce.end(undefined);
