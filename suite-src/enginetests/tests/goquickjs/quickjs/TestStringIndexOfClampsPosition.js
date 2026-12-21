/*---
description: go-quickjs TestStringIndexOfClampsPosition
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("aaaa".indexOf("aa", Infinity), "-1");
});

testCase(1, function () {
checkEval("aaaa".indexOf("aa", "Infinity"), "-1");
});

testCase(2, function () {
checkEval("aaaa".indexOf("aa", 1e21), "-1");
});

testCase(3, function () {
checkEval("aaaa".indexOf("aa", 4), "-1");
});

testCase(4, function () {
checkEval("aaaa".indexOf("aa", 5), "-1");
});

testCase(5, function () {
checkEval("aaaa".indexOf("", Infinity), "4");
});

testCase(6, function () {
checkEval("aaaa".indexOf("", 2), "2");
});

testCase(7, function () {
checkEval("aaaa".indexOf("aa", -Infinity), "0");
});

testCase(8, function () {
checkEval("aaaa".indexOf("aa", NaN), "0");
});

testCase(9, function () {
checkEval("aaaa".indexOf("aa", -0.9), "0");
});

testCase(10, function () {
checkEval("aaaa".indexOf("aa", 1.9), "1");
});

testCase(11, function () {
checkEval("aaaa".indexOf("aa", "2.9"), "2");
});

testCase(12, function () {
checkEval("aaaa".indexOf("aa", undefined), "0");
});

testCase(13, function () {
checkEval("aaaa".indexOf("aa"), "0");
});

;__ce.end(undefined);
