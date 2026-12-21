/*---
description: go-quickjs TestStringConcatenationAndCoercion
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("a" + "b", "ab");
});

testCase(1, function () {
checkEval("n: " + 1, "n: 1");
});

testCase(2, function () {
checkEval(1 + "2", "12");
});

testCase(3, function () {
checkEval(1 + 2 + "3", "33");
});

testCase(4, function () {
checkEval("3" + 1 + 2, "312");
});

testCase(5, function () {
checkEval("" + null, "null");
});

testCase(6, function () {
checkEval("" + undefined, "undefined");
});

testCase(7, function () {
checkEval("" + true, "true");
});

testCase(8, function () {
checkEval("" + [1,2], "1,2");
});

testCase(9, function () {
checkEval("" + {}, "[object Object]");
});

;__ce.end(undefined);
