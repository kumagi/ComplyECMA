/*---
description: go-quickjs TestWithReferenceResolvedOnce
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function t() {
		    var x = 0
		    var scope = {get x() { delete this.x; return 2 }}
		    with (scope) { x ^= 3 }
		    return scope.x + "," + x
		  }
		  checkEval(t(), "1,0");
});

testCase(1, function () {
function t() {
		    var x = 0
		    var scope = {get x() { delete this.x; return 2 }}
		    with (scope) { x++ }
		    return scope.x + "," + x
		  }
		  checkEval(t(), "3,0");
});

testCase(2, function () {
function t() {
		    var x = 0
		    var scope = {get x() { delete this.x; return 2 }}
		    with (scope) { x &&= 9 }
		    return scope.x + "," + x
		  }
		  checkEval(t(), "9,0");
});

testCase(3, function () {
var scope = {get x() { delete this.x; return 2 }}
		  var caught = ""
		  with (scope) {
		    (function () {
		      "use strict"
		      try { x ^= 3 } catch (e) { caught = e.constructor.name }
		    })()
		  }
		  checkEval(caught + "," + ("x" in scope), "ReferenceError,false");
});

testCase(4, function () {
function t() {
		    var x = 5, s = {x: 1}
		    with (s) { x += 2 }
		    return s.x + "," + x
		  }
		  checkEval(t(), "3,5");
});

testCase(5, function () {
function t() {
		    var x = 5
		    with ({}) { x += 2; x++ }
		    return x
		  }
		  checkEval(t(), "8");
});

testCase(6, function () {
function t() {
		    var x = 0, s = {x: 1}
		    var post, pre
		    with (s) { post = x++; pre = ++x }
		    return [post, pre, s.x, x].join(",")
		  }
		  checkEval(t(), "1,3,3,0");
});

testCase(7, function () {
function t() {
		    var s = {x: "1"}
		    var r
		    with (s) { r = x++ }
		    return typeof r + "," + r + "," + s.x
		  }
		  checkEval(t(), "number,1,2");
});

testCase(8, function () {
var caught = ""
		  function t() {
		    const x = 1
		    with ({}) { try { x += 1 } catch (e) { caught = e.constructor.name } }
		  }
		  t(); checkEval(caught, "TypeError");
});

;__ce.end(undefined);
