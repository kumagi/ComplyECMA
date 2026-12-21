/*---
description: go-quickjs TestRegExp
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(/ab/.test("xaby"), "true");
});

testCase(1, function () {
checkEval(/ab/.test("xyz"), "false");
});

testCase(2, function () {
checkEval(/a(b)c/.exec("abc")[1], "b");
});

testCase(3, function () {
checkEval(/a(b)c/.exec("abc").index, "0");
});

testCase(4, function () {
checkEval(String(/nope/.exec("abc")), "null");
});

testCase(5, function () {
checkEval(String(/ab/gi), "/ab/gi");
});

testCase(6, function () {
checkEval(/ab/gi.flags, "gi");
});

testCase(7, function () {
checkEval(/ab/g.source, "ab");
});

testCase(8, function () {
checkEval(/ab/g.global, "true");
});

testCase(9, function () {
checkEval(/ab/.global, "false");
});

testCase(10, function () {
checkEval(new RegExp("a+", "g").test("aaa"), "true");
});

testCase(11, function () {
checkEval(/a/g.lastIndex, "0");
});

testCase(12, function () {
const re = /a/g; re.test("aa"); checkEval(re.lastIndex, "1");
});

testCase(13, function () {
checkEval(/A/i.test("a"), "true");
});

testCase(14, function () {
checkEval(/\u{1F600}/u.test("😀"), "true");
});

testCase(15, function () {
checkEval(/(?<y>\d{4})/.exec("2024").groups.y, "2024");
});

testCase(16, function () {
checkEval(String(/(a)?b/.exec("b")[1]), "undefined");
});

;__ce.end(undefined);
