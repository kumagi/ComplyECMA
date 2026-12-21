/*---
description: go-quickjs TestFinalSigmaLooksPastPunctuation
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("A.\u03A3".toLowerCase(), "a.ς");
});

testCase(1, function () {
checkEval("A'\u03A3".toLowerCase(), "a'ς");
});

testCase(2, function () {
checkEval("A:\u03A3".toLowerCase(), "a:ς");
});

testCase(3, function () {
checkEval("A\u00AD\u03A3".toLowerCase(), "a­ς");
});

testCase(4, function () {
checkEval("A\u03A3.b".toLowerCase(), "aσ.b");
});

testCase(5, function () {
checkEval("A\u03A3\u00ADB".toLowerCase(), "aσ­b");
});

testCase(6, function () {
checkEval(".\u03A3".toLowerCase(), ".σ");
});

testCase(7, function () {
checkEval("\u03A3".toLowerCase(), "σ");
});

;__ce.end(undefined);
