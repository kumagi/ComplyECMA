/*---
description: go-quickjs TestStringReplaceConvertsTheReplacementOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0
		  var r = {toString: function () { n++; return "b" }}
		  checkEval("".replace("a", r) + "," + n, ",1");
});

testCase(1, function () {
var n = 0
		  var r = {toString: function () { n++; return "b" }}
		  checkEval("aa".replaceAll("a", r) + "," + n, "bb,1");
});

testCase(2, function () {
var n = 0
		  var r = {}
		  r[Symbol.toPrimitive] = function () { n++; return "b" }
		  checkEval("aa".replaceAll("a", r) + "," + n, "bb,1");
});

testCase(3, function () {
checkEval("aa".replaceAll("a", undefined), "undefinedundefined");
});

testCase(4, function () {
checkEval("aa".replaceAll("a", null), "nullnull");
});

testCase(5, function () {
var n = 0
		  checkEval("aa".replaceAll("a", function () { n++; return "b" }) + "," + n, "bb,2");
});

;__ce.end(undefined);
