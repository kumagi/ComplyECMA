/*---
description: njs unit::Arrays_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [ 5, 6, 7 ]; checkEval(a['01'], "undefined");
});

testCase(1, function () {
var a = [ 5, 6, 7 ]; checkEval(a[0x1], "6");
});

testCase(2, function () {
var a = [ 5, 6, 7 ]; checkEval(a['0x1'], "undefined");
});

testCase(3, function () {
checkEval([] - 2, "-2");
});

testCase(4, function () {
checkEval([1] - 2, "-1");
});

testCase(5, function () {
checkEval([[1]] - 2, "-1");
});

testCase(6, function () {
checkEval([[[1]]] - 2, "-1");
});

testCase(7, function () {
var a = []; checkEval(a - 2, "-2");
});

testCase(8, function () {
var a = [1]; checkEval(a - 2, "-1");
});

testCase(9, function () {
var a = []; a[0] = 1; checkEval(a - 2, "-1");
});

testCase(10, function () {
checkEval([] + 2 + 3, "23");
});

testCase(11, function () {
checkEval([1] + 2 + 3, "123");
});

testCase(12, function () {
var a = []; checkEval(a + 2 + 3, "23");
});

testCase(13, function () {
var a = [1]; checkEval(a + 2 + 3, "123");
});

testCase(14, function () {
var a = [1,2], i = 0; a[i++] += a[0] = 5 + i;checkEval(a[0] +' '+ a[1], "7 2");
});

;__ce.end(undefined);
