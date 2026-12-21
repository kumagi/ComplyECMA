/*---
description: go-quickjs TestRegExpConstructorFromRegExpLike
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {source: "abc", flags: "g"}; o[Symbol.match] = true;
		  checkEval(String(new RegExp(o)), "/abc/g");
});

testCase(1, function () {
var o = {source: "abc", flags: "g"}; o[Symbol.match] = true;
		  checkEval(String(new RegExp(o, "i")), "/abc/i");
});

testCase(2, function () {
var o = {source: "abc", toString: function () { return "x" }};
		  checkEval(String(new RegExp(o)), "/x/");
});

testCase(3, function () {
var re = /a/g; checkEval(String(RegExp(re) === re), "true");
});

testCase(4, function () {
var re = /a/g; checkEval(String(new RegExp(re) === re), "false");
});

testCase(5, function () {
var re = /a/g; checkEval(String(RegExp(re, "i") === re), "false");
});

testCase(6, function () {
checkEval(String(new RegExp("a", "g")), "/a/g");
});

testCase(7, function () {
checkEval(RegExp.escape("$"), "\\$");
});

testCase(8, function () {
checkEval(RegExp.escape("."), "\\.");
});

testCase(9, function () {
checkEval(RegExp.escape("_"), "_");
});

testCase(10, function () {
checkEval(RegExp.escape("a"), "\\x61");
});

testCase(11, function () {
checkEval(RegExp.escape("ab"), "\\x61b");
});

testCase(12, function () {
checkEval(RegExp.escape(" "), "\\x20");
});

testCase(13, function () {
checkEval(RegExp.escape(" "), "\\u202f");
});

testCase(14, function () {
checkEval(RegExp.escape("-"), "\\x2d");
});

;__ce.end(undefined);
