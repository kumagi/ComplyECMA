/*---
description: go-quickjs TestDirectEvalWithSpreadArguments
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var x = "global";
		  checkEval((function () { var x = "local"; eval(...["x = 0;"]); return String(x) })(), "0");
});

testCase(1, function () {
var x = "global";
		  checkEval((function () { var x = "local"; eval(...[], "x = 1;"); return String(x) })(), "1");
});

testCase(2, function () {
var x = "global";
		  checkEval((function () { var x = "local"; eval("x = 2;", ...[]); return String(x) })(), "2");
});

testCase(3, function () {
var x = "global";
		  (function () { var x = "local"; eval(...["x = 0;"]) })(); checkEval(x, "global");
});

testCase(4, function () {
var count = 0;
		  var iter = {}; iter[Symbol.iterator] = function () {
		    count++; return {next: function () { return {done: true} }} };
		  var r = (function () { var x = "l"; eval(...iter, "x = 4;"); return String(x) })();
		  checkEval(r + "," + count, "4,1");
});

testCase(5, function () {
checkEval(String(eval(...[1])), "1");
});

;__ce.end(undefined);
