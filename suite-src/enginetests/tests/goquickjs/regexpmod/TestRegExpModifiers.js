/*---
description: go-quickjs TestRegExpModifiers
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String(/(?i:a)b/.test("Ab")), "true");
});

testCase(1, function () {
checkEval(String(/(?i:a)b/.test("AB")), "false");
});

testCase(2, function () {
checkEval(String(/(?i:a)b/.test("ab")), "true");
});

testCase(3, function () {
checkEval(String(/a(?i:b)c/.test("aBc")), "true");
});

testCase(4, function () {
checkEval(String(/a(?i:b)c/.test("aBC")), "false");
});

testCase(5, function () {
checkEval(String(/(?-i:a)b/i.test("Ab")), "false");
});

testCase(6, function () {
checkEval(String(/(?-i:a)b/i.test("aB")), "true");
});

testCase(7, function () {
checkEval(String(/(?s:.)/.test("\n")), "true");
});

testCase(8, function () {
checkEval(String(/./.test("\n")), "false");
});

testCase(9, function () {
checkEval(String(/(?-s:.)/s.test("\n")), "false");
});

testCase(10, function () {
checkEval(String(/(?m:^b)/.test("a\nb")), "true");
});

testCase(11, function () {
checkEval(String(/^b/.test("a\nb")), "false");
});

testCase(12, function () {
checkEval(String(/(?-m:^b)/m.test("a\nb")), "false");
});

testCase(13, function () {
checkEval(String(/(?im-s:a.)/.test("A\n")), "false");
});

testCase(14, function () {
checkEval(String(/(?im-s:^a.)/.test("x\nAb")), "true");
});

testCase(15, function () {
checkEval(String(/(?i:a(?-i:b)c)/.test("AbC")), "true");
});

testCase(16, function () {
checkEval(String(/(?i:a(?-i:b)c)/.test("ABC")), "false");
});

testCase(17, function () {
checkEval(/(?i:a)(b)/.exec("Ab")[1], "b");
});

testCase(18, function () {
checkEval(String(/(?i:a)(b)/.exec("Ab").length), "2");
});

testCase(19, function () {
checkEval(String(/^a$/m.test("b\na")), "true");
});

testCase(20, function () {
checkEval(String(/A/i.test("a")), "true");
});

testCase(21, function () {
checkEval("aXbXc".split(/x/i).join("-"), "a-b-c");
});

testCase(22, function () {
checkEval(String(/a.c/s.test("a\nc")), "true");
});

;__ce.end(undefined);
