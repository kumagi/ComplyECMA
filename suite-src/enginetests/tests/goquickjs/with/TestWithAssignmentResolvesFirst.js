/*---
description: go-quickjs TestWithAssignmentResolvesFirst
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function t() {
		    var x = 0
		    var scope = {x: 1}
		    with (scope) { x = (delete scope.x, 2) }
		    return scope.x + "," + x
		  }
		  checkEval(t(), "2,0");
});

testCase(1, function () {
function t() {
		    var x = 0, s = {x: 1}
		    with (s) { x = 5 }
		    return s.x + "," + x
		  }
		  checkEval(t(), "5,0");
});

testCase(2, function () {
function t() {
		    var x = 0, s = {}
		    with (s) { x = 5 }
		    return String(s.x) + "," + x
		  }
		  checkEval(t(), "undefined,5");
});

testCase(3, function () {
var scope = {x: 1}
		  var caught = ""
		  with (scope) {
		    (function () {
		      "use strict"
		      try { x = (delete scope.x, 2) } catch (e) { caught = e.constructor.name }
		    })()
		  }
		  checkEval(caught + "," + ("x" in scope), "ReferenceError,false");
});

;__ce.end(undefined);
