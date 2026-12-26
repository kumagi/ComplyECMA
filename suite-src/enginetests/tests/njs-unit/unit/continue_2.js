/*---
description: njs unit::continue_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("var a = [], i; for (i in a) continue;"), "undefined");
});

testCase(1, function () {
checkEval(evalText("var a = [], i; for (i in a) { continue }"), "undefined");
});

testCase(2, function () {
var a = [1,2,3,4,5]; var s = 0, i;for (i in a) { if (a[i] > 4) continue; else s += a[i] } checkEval(s, "10");
});

testCase(3, function () {
var a = [1,2,3,4,5]; var s = 0, i;for (i in a) { if (a[i] > 4) continue; s += a[i] } checkEval(s, "10");
});

testCase(4, function () {
checkEval(evalText("var a; for (a = 1; a; a--) switch (a) { case 0: continue }"), "undefined");
});

testCase(7, function () {
checkEval(evalText("while (0) {continue\n}"), "undefined");
});

;__ce.end(undefined);
