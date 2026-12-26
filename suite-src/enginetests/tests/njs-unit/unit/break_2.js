/*---
description: njs unit::break_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("var a = [], i; for (i in a) break"), "undefined");
});

testCase(1, function () {
checkEval(evalText("var a = [], i; for (i in a) break;"), "undefined");
});

testCase(2, function () {
checkEval(evalText("var a = [], i; for (i in a) { break }"), "undefined");
});

testCase(3, function () {
var a = [1,2,3,4,5]; var s = 0, i;for (i in a) { if (a[i] > 4) break; else s += a[i] } checkEval(s, "10");
});

testCase(4, function () {
var a = [1,2,3,4,5]; var s = 0, i;for (i in a) { if (a[i] > 4) break; s += a[i] } checkEval(s, "10");
});

testCase(5, function () {
var a = [1,2,3,4,5]; var s = 0, i;for (i in a) if (a[i] > 4) break; s += a[i]; checkEval(s, "5");
});

testCase(6, function () {
checkEval(evalText("while (0) {break\n}"), "undefined");
});

;__ce.end(undefined);
