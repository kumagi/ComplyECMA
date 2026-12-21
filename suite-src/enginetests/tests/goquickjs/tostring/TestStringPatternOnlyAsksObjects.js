/*---
description: go-quickjs TestStringPatternOnlyAsksObjects
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
Object.defineProperty(String.prototype, Symbol.match,
		    {get: function () { throw new Error("asked") }});
		  checkEval("a,b,c".match(",").join("|"), ",");
});

testCase(1, function () {
Object.defineProperty(String.prototype, Symbol.split,
		    {get: function () { throw new Error("asked") }});
		  checkEval("a,b".split(",").join("|"), "a|b");
});

testCase(2, function () {
Object.defineProperty(String.prototype, Symbol.replace,
		    {get: function () { throw new Error("asked") }});
		  checkEval("abc".replace("b", "X"), "aXc");
});

testCase(3, function () {
var o = {}; o[Symbol.search] = function () { return 42 };
		  checkEval(String("x".search(o)), "42");
});

testCase(4, function () {
checkEval("abc".replace("b", "[$&]"), "a[b]c");
});

testCase(5, function () {
checkEval("abc".replace("b", "$$"), "a$c");
});

testCase(6, function () {
checkEval("abc".replace("b", "$`"), "aac");
});

testCase(7, function () {
checkEval("abc".replace("b", "$'"), "acc");
});

testCase(8, function () {
checkEval("a-b".replaceAll("-", "$&$&"), "a--b");
});

testCase(9, function () {
class A { m() { return arguments.length } }
		  class B extends A { m(...a) { return super.m(...a) } }
		  checkEval(String(new B().m(1, 2)), "2");
});

testCase(10, function () {
class C { #m(...a) { return a.join(",") } run() { return this.#m(...[1, 2]) } }
		  checkEval(new C().run(), "1,2");
});

;__ce.end(undefined);
