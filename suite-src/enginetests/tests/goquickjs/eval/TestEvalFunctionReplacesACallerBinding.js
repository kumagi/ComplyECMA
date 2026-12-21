/*---
description: go-quickjs TestEvalFunctionReplacesACallerBinding
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var initial
		  ;(function () { var f = 88; eval("initial = f; function f() { return 33 }") })();
		  checkEval([typeof initial, initial()].join(","), "function,33");
});

testCase(1, function () {
var out
		  ;(function () {
		    var f = 88
		    eval("function f() { return 33 }")
		    out = typeof f + ":" + f()
		  })();
		  checkEval(out, "function:33");
});

testCase(2, function () {
var initial
		  ;(function () { eval("initial = f; function f() { return 33 }") })();
		  checkEval([typeof initial, typeof f].join(","), "function,undefined");
});

testCase(3, function () {
var out
		  ;(function (p) { eval("function p() { return 1 }"); out = typeof p })(5);
		  checkEval(out, "function");
});

;__ce.end(undefined);
