/*---
description: go-quickjs TestRegExpModifierGroups
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(new RegExp("(?i:a)b").test("Ab")), "true");
});

testCase(1, function () {
checkEval(String(new RegExp("(?i:a)b").test("AB")), "false");
});

testCase(2, function () {
checkEval(String(new RegExp("(?-i:a)b", "i").test("Ab")), "false");
});

testCase(3, function () {
checkEval(String(new RegExp("(?-i:a)b", "i").test("aB")), "true");
});

testCase(4, function () {
checkEval(String(new RegExp("(?m:^b)").test("a\nb")), "true");
});

testCase(5, function () {
checkEval(String(new RegExp("(?s:.)").test("\n")), "true");
});

testCase(6, function () {
checkEval(String(new RegExp("(?m-:es$)").test("es")), "true");
});

testCase(7, function () {
checkEval(String(new RegExp("(?ms-:a)").test("a")), "true");
});

testCase(8, function () {
checkEval(String(new RegExp("(?-m:^b)", "m").test("a\nb")), "false");
});

testCase(9, function () {
checkThrows("SyntaxError", "new RegExp(\"(?-:a)\")");
});

testCase(10, function () {
checkThrows("SyntaxError", "new RegExp(\"(?g:a)\")");
});

testCase(11, function () {
checkThrows("SyntaxError", "new RegExp(\"(?u:a)\")");
});

testCase(12, function () {
checkThrows("SyntaxError", "new RegExp(\"(?ii:a)\")");
});

testCase(13, function () {
checkThrows("SyntaxError", "new RegExp(\"(?i-i:a)\")");
});

;__ce.end(undefined);
