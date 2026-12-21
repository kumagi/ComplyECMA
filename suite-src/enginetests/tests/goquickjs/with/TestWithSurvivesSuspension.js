/*---
description: go-quickjs TestWithSurvivesSuspension
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function* g() { var x = 1; yield x; with ({x: 2}) { yield x } yield x }
		  var it = g();
		  checkEval([it.next().value, it.next().value, it.next().value, it.next().done].join(","), "1,2,1,true");
});

testCase(1, function () {
function* g() {
		    with ({x: 1}) { yield x; with ({x: 2}) { yield x } yield x }
		  }
		  var it = g(); checkEval([...it].join(","), "1,2,1");
});

testCase(2, function () {
var g; with ({x: "obj"}) { g = function* () { yield x } }
		  checkEval(g().next().value, "obj");
});

testCase(3, function () {
function* g() { with ({x: [1, 2]}) { yield* x } }
		  checkEval([...g()].join(","), "1,2");
});

;__ce.end(undefined);
