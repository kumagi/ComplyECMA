/*---
description: go-quickjs TestWithScopesAreCapturedPerClosure
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = 1
		  var f
		  with ({a: 2}) { f = function () { return a } }
		  var r
		  with ({a: 3}) { r = f() }
		  checkEval(String(r), "2");
});

testCase(1, function () {
var a = 1, fs = []
		  for (var i = 0; i < 3; i++) {
		    with ({a: i}) { fs.push(function () { return a }) }
		  }
		  checkEval(fs.map(function (f) { return f() }).join(","), "0,1,2");
});

testCase(2, function () {
var f
		  with ({a: 1}) { with ({b: 2}) { f = function () { return a + b } } }
		  checkEval(String(f()), "3");
});

;__ce.end(undefined);
