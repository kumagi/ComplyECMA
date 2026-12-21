/*---
description: go-quickjs TestFunctionLengthAndNameOrder
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(2, function () {
class C { static method() {} static length() {} }
		  checkEval(Object.getOwnPropertyNames(C).join(","), "length,name,prototype,method");
});

testCase(3, function () {
class C { static method() {} static name() {} }
		  checkEval(Object.getOwnPropertyNames(C).join(","), "length,name,prototype,method");
});

testCase(4, function () {
var k = "length"
		  class C { static method() {} static [k]() {} }
		  checkEval(Object.getOwnPropertyNames(C).join(","), "length,name,prototype,method");
});

;__ce.end(undefined);
