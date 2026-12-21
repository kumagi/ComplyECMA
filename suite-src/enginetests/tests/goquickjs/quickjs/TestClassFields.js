/*---
description: go-quickjs TestClassFields
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class A { x = 1; } checkEval(new A().x, "1");
});

testCase(1, function () {
class A { x; } checkEval(String(new A().x), "undefined");
});

testCase(2, function () {
class A { x = 1; y = this.x + 1; } checkEval(new A().y, "2");
});

testCase(3, function () {
class A { static s = 7; } checkEval(A.s, "7");
});

testCase(4, function () {
class A { static { A.z = 3; } } checkEval(A.z, "3");
});

testCase(5, function () {
class A { x = 1; } checkEval(A.prototype.hasOwnProperty("x"), "false");
});

testCase(6, function () {
class A { x = 1; } checkEval(new A().hasOwnProperty("x"), "true");
});

testCase(7, function () {
class A { constructor() { this.fromBase = 1; } }
		  class B extends A { own = this.fromBase + 1; }
		  checkEval(new B().own, "2");
});

;__ce.end(undefined);
