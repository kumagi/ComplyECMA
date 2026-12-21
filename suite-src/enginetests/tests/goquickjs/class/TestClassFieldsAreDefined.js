/*---
description: go-quickjs TestClassFieldsAreDefined
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { x = 1; } checkEval(String(new C().x), "1");
});

testCase(1, function () {
class C { x = 1 } var d = Object.getOwnPropertyDescriptor(new C(), "x");
		  checkEval([d.writable, d.enumerable, d.configurable].join(","), "true,true,true");
});

testCase(2, function () {
class C { ["a" + "b"] = 1 } checkEval(String(new C().ab), "1");
});

testCase(3, function () {
class C { #x = 1; #y = 2; m() { return this.#x + this.#y; } }
		  checkEval(String(new C().m()), "3");
});

testCase(4, function () {
class C { static x = 1 } checkEval(String(C.x), "1");
});

testCase(5, function () {
var called = false;
		  class B { set x(v) { called = true; } }
		  class D extends B { x = 1; }
		  checkEval([new D().x, called].join(","), "1,false");
});

testCase(6, function () {
var called = false;
		  class B { static set x(v) { called = true; } }
		  class D extends B { static x = 1; }
		  checkEval([D.x, called].join(","), "1,false");
});

testCase(7, function () {
checkThrows("TypeError", function () {
class C { #x; static set(o) { o.#x = 1; } } C.set({})
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
class C { #x; static get(o) { return o.#x; } } C.get({})
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
class C { #m() {} static call(o) { return o.#m(); } } C.call({})
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
class C { static #x = 1; static get(o) { return o.#x; } } C.get({})
});
});

;__ce.end(undefined);
