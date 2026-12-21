/*---
description: go-quickjs TestAssigningThroughAPrimitive
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var n = 0
		  Object.defineProperty(Number.prototype, "p", {set: function () { n++ }})
		  ;(0).p = 1
		  checkEval(String(n), "1");
});

testCase(1, function () {
var seen
		  Object.defineProperty(String.prototype, "p", {
		    set: function (v) { "use strict"; seen = typeof this + ":" + this + ":" + v }
		  })
		  "x".p = 1
		  checkEval(seen, "string:x:1");
});

testCase(2, function () {
var n = 0
		  var spy = new Proxy({}, {set: function () { n++; return true }})
		  Object.setPrototypeOf(Number.prototype, spy)
		  ;(0).zz = 1
		  checkEval(String(n), "1");
});

testCase(5, function () {
checkEval((function () { "use strict"
		   try { "ab".length = 5; return "no throw" } catch (e) { return e.constructor.name } })(), "TypeError");
});

testCase(6, function () {
"ab".length = 5; checkEval("ab".length, "2");
});

;__ce.end(undefined);
