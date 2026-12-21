/*---
description: go-quickjs TestStringPatternArgumentsArePatterns
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String("ab3c".search("\\d")), "2");
});

testCase(1, function () {
checkEval(String("a.c".search(".")), "0");
});

testCase(2, function () {
checkEval(String("a1b2".match("\\d")), "1");
});

testCase(3, function () {
checkEval(String([..."a1b2".matchAll("\\d")].length), "2");
});

testCase(4, function () {
var re = {}; re[Symbol.search] = null; re.toString = function () { return "\\d" }
		  checkEval(String("ab3c".search(re)), "2");
});

testCase(5, function () {
var re = {}; re[Symbol.match] = null; re.toString = function () { return "\\d" }
		  checkEval(String("ab3c".match(re)), "3");
});

testCase(6, function () {
checkEval("a.c".replace(".", "X"), "aXc");
});

testCase(7, function () {
checkEval(String("a.c".split(".")), "a,c");
});

;__ce.end(undefined);
