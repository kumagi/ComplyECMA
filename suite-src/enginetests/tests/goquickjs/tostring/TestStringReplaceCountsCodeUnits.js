/*---
description: go-quickjs TestStringReplaceCountsCodeUnits
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("áXbXc".replaceAll("X", "[$']"), "á[bXc]b[c]c");
});

testCase(1, function () {
checkEval("áXbXc".replaceAll("X", "[$`]"), "á[á]b[áXb]c");
});

testCase(2, function () {
checkEval("日X本".replaceAll("X", "[$`]"), "日[日]本");
});

testCase(3, function () {
checkEval("áXbXc".replaceAll("X", "[$&]"), "á[X]b[X]c");
});

testCase(4, function () {
var at = []
		  "áXbXc".replaceAll("X", function (m, i) { at.push(i); return "-" })
		  checkEval(at.join(","), "1,3");
});

testCase(5, function () {
checkEval("áXbXc".replace(/X/g, "[$']"), "á[bXc]b[c]c");
});

testCase(6, function () {
checkEval("a\u{1F600}b".replaceAll("b", "[$`]").length, "8");
});

testCase(7, function () {
checkEval("a\uD800b".replaceAll("b", "[$`]") === "a\uD800[a\uD800]", "true");
});

;__ce.end(undefined);
