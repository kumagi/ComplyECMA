/*---
description: go-quickjs TestObjectSubclassIgnoresItsArgument
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class O extends Object {}
		  var o = new O({a: 1});
		  checkEval([String(o.a), Object.getPrototypeOf(o) === O.prototype].join(","), "undefined,true");
});

testCase(1, function () {
class O extends Object {}
		  var o = Reflect.construct(Object, [{b: 2}], O);
		  checkEval([String(o.b), Object.getPrototypeOf(o) === O.prototype].join(","), "undefined,true");
});

testCase(2, function () {
checkEval(String(new Object(1) instanceof Number) + "," + String(Object(1) instanceof Number), "true,true");
});

testCase(3, function () {
var o = {}; checkEval(String(new Object(o) === o), "true");
});

testCase(4, function () {
checkEval(typeof new Object(), "object");
});

;__ce.end(undefined);
