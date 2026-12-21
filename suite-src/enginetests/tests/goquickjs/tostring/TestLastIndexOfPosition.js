/*---
description: go-quickjs TestLastIndexOfPosition
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(String("canal".lastIndexOf("a")), "3");
});

testCase(1, function () {
checkEval(String("canal".lastIndexOf("a", 2)), "1");
});

testCase(2, function () {
checkEval(String("canal".lastIndexOf("a", 0)), "-1");
});

testCase(3, function () {
checkEval(String("canal".lastIndexOf("x")), "-1");
});

testCase(4, function () {
checkEval(String("canal".lastIndexOf("a", undefined)), "3");
});

testCase(5, function () {
checkEval(String("canal".lastIndexOf("a", NaN)), "3");
});

testCase(6, function () {
checkEval(String("canal".lastIndexOf("a", -1)), "-1");
});

testCase(7, function () {
checkEval(String("canal".lastIndexOf("a", Infinity)), "3");
});

testCase(8, function () {
checkEval(String("abab".lastIndexOf("")), "4");
});

testCase(9, function () {
checkEval(String("abab".lastIndexOf("", 2)), "2");
});

testCase(10, function () {
var order = []
		  var a = {toString: function () { order.push("search"); return "a" }}
		  var b = {valueOf: function () { order.push("position"); return 0 }}
		  "canal".lastIndexOf(a, b); checkEval(order.join(), "search,position");
});

;__ce.end(undefined);
