/*---
description: go-quickjs TestFinallyRunsOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0
		  var f = function () {
		    try { return "try" } catch (e) { return "catch" } finally { n += 1 }
		    return "wat"
		  }
		  checkEval(f() + "," + n, "try,1");
});

testCase(1, function () {
var n = 0
		  var f = function () {
		    try { throw "t" } catch (e) { return "catch" } finally { n += 1 }
		    return "wat"
		  }
		  checkEval(f() + "," + n, "catch,1");
});

testCase(2, function () {
var n = 0
		  var f = function () { try { return "try" } finally { n += 1 } }
		  checkEval(f() + "," + n, "try,1");
});

testCase(3, function () {
var n = 0
		  var f = function () { try { return "try" } finally { n += 1; return "fin" } }
		  checkEval(f() + "," + n, "fin,1");
});

testCase(4, function () {
var order = []
		  var f = function () {
		    try { try { return "x" } finally { order.push("inner") } }
		    finally { order.push("outer") }
		  }
		  checkEval(f() + "," + order.join(), "x,inner,outer");
});

testCase(5, function () {
var order = []
		  try {
		    (function () { try { try { throw "e" } finally { order.push("inner") } }
		      finally { order.push("outer") } })()
		  } catch (e) { order.push("caught") }
		  checkEval(order.join(), "inner,outer,caught");
});

;__ce.end(undefined);
