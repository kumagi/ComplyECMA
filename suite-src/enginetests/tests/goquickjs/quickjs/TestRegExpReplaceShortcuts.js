/*---
description: go-quickjs TestRegExpReplaceShortcuts
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval("a-b-c".replace(/-/g, "+"), "a+b+c");
});

testCase(1, function () {
checkEval("abc".replace(/x*/g, "_"), "_a_b_c_");
});

testCase(2, function () {
checkEval(String.fromCodePoint(0x1F600, 97, 0x1F600).replace(/(?:)/gu, ".") === "." + String.fromCodePoint(0x1F600) + ".a." + String.fromCodePoint(0x1F600) + ".", "true");
});

testCase(3, function () {
checkEval(String.fromCodePoint(0x1F600, 97).replace(/(?:)/g, ".").length, "7");
});

testCase(4, function () {
var re = /a/y; re.lastIndex = 1; checkEval("aab".replace(re, "X") + " " + re.lastIndex, "aXb 2");
});

testCase(5, function () {
var re = /a/g; re.lastIndex = 5; checkEval("aXa".replace(re, "") + " " + re.lastIndex, "X 0");
});

testCase(6, function () {
var s = "abc"; checkEval(s.replace(/z/g, "y") === s, "true");
});

testCase(7, function () {
checkEval("aaa".replace(/a/g, "bb"), "bbbbbb");
});

testCase(8, function () {
checkEval("x1y22".replace(/([0-9])+/g, "<$1>") + " " + "x1y22".replace(/[0-9]+/g, "#"), "x<1>y<2> x#y#");
});

testCase(9, function () {
var re = /b/g; re[Symbol.replace] = function* (s, r) { yield s + r }; checkEval([..."abc".replace(re, "!")].join(), "abc!");
});

testCase(10, function () {
var o = { [Symbol.split]: (s, l) => [s, l] }; checkEval("abc".split(o, 7).join(), "abc,7");
});

testCase(11, function () {
checkEval(typeof 1 + typeof "" + typeof null + typeof undefined + typeof {} + typeof (() => 0) + typeof 1n + typeof Symbol() + typeof true, "numberstringobjectundefinedobjectfunctionbigintsymbolboolean");
});

testCase(12, function () {
var a = []; for (let i = 0; i < 3; i++) a.push(typeof i); checkEval(a.join(), "number,number,number");
});

;__ce.end(undefined);
