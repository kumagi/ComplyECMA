/*---
description: go-quickjs TestWithResolvesBeforeEvaluating
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var obj = {test262id: 1}
		  with (obj) { var test262id = delete obj.test262id }
		  checkEval([String(obj.test262id), String(test262id)].join(","), "true,undefined");
});

testCase(1, function () {
var obj = {x: 1}
		  var out
		  with (obj) { x = (delete obj.x, 2) }
		  checkEval([String(obj.x), String(globalThis.x)].join(","), "2,undefined");
});

testCase(2, function () {
var y = 1
		  var obj = {}
		  with (obj) { y = (obj.y = 9, 2) }
		  checkEval([String(y), String(obj.y)].join(","), "2,9");
});

testCase(3, function () {
var obj = {a: 1}
		  with (obj) { var a = 5 }
		  checkEval([String(obj.a), String(globalThis.a)].join(","), "5,undefined");
});

testCase(4, function () {
var obj = {}
		  with (obj) { var b = 5 }
		  checkEval([String(obj.b), String(b)].join(","), "undefined,5");
});

;__ce.end(undefined);
