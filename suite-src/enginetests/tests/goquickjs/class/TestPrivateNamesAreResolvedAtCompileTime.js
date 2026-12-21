/*---
description: go-quickjs TestPrivateNamesAreResolvedAtCompileTime
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
class C { #x = 1; m() { return this.#x; } } String(new C().m())
;
checkThrows("SyntaxError", "throw 0; class C { #constructor; }");
});

testCase(1, function () {
class C { #m() { return 1; } m() { return this.#m(); } } checkEval(String(new C().m()), "1");
});

testCase(2, function () {
class C { static #x = 1; static m() { return C.#x; } } checkEval(String(C.m()), "1");
});

testCase(3, function () {
class C { #x; static has(o) { return #x in o; } }
		  checkEval([C.has(new C()), C.has({})].join(","), "true,false");
});

testCase(4, function () {
class C { m() { return this.#x; } #x = 2; } checkEval(String(new C().m()), "2");
});

testCase(5, function () {
class Outer { #p = 1;
		    m() { var self = this;
		      return (class extends Object { static f() { return self.#p } }).f() } }
		  checkEval(String(new Outer().m()), "1");
});

testCase(6, function () {
class Outer { #x = 3;
		    m() { var self = this; return (class { static f() { return self.#x; } }).f(); }
		  } checkEval(String(new Outer().m()), "3");
});

testCase(7, function () {
class C { get #x() { return 4; } set #x(v) {} m() { return this.#x; } }
		  checkEval(String(new C().m()), "4");
});

testCase(8, function () {
checkThrows("SyntaxError", "throw 0; class C { m() { this.#x; } }");
});

testCase(9, function () {
checkThrows("SyntaxError", "throw 0; class C { m() { return #x in this; } }");
});

testCase(10, function () {
checkThrows("SyntaxError", "throw 0; this.#x;");
});

testCase(11, function () {
checkThrows("SyntaxError", "throw 0; function f() { return this.#x; }");
});

testCase(12, function () {
checkThrows("SyntaxError", "throw 0; class C { #x; } class D { m() { return this.#x; } }");
});

testCase(13, function () {
checkThrows("SyntaxError", "throw 0; class C { #x; m() { return (class { n(o) { return o.#y; } }); } }");
});

testCase(14, function () {
checkThrows("SyntaxError", "throw 0; class C { m() { this.#x = 1; } }");
});

testCase(15, function () {
checkThrows("SyntaxError", "throw 0; class C { m() { this.#x += 1; } }");
});

testCase(16, function () {
checkThrows("SyntaxError", "throw 0; class C { #x; m() { delete this.#x; } }");
});

testCase(17, function () {
checkThrows("SyntaxError", "throw 0; class C { #x; m() { delete (this.#x); } }");
});

testCase(18, function () {
checkThrows("SyntaxError", "throw 0; class C { #m() {} m() { delete this.#m; } }");
});

testCase(19, function () {
checkThrows("SyntaxError", "throw 0; class C { get constructor() {} }");
});

testCase(20, function () {
checkThrows("SyntaxError", "throw 0; class C { set constructor(v) {} }");
});

testCase(21, function () {
checkThrows("SyntaxError", "throw 0; class C { *constructor() {} }");
});

testCase(23, function () {
checkThrows("SyntaxError", "throw 0; class C { #x; #x; }");
});

testCase(24, function () {
checkThrows("SyntaxError", "throw 0; class C { static prototype() {} }");
});

testCase(25, function () {
checkThrows("SyntaxError", "throw 0; class C extends (o) => [o.#foo] { #foo; }");
});

testCase(26, function () {
checkThrows("SyntaxError", "throw 0; class C extends [this.#x] { #x; }");
});

testCase(27, function () {
class C { #x = 1; m() { return this.#x; } } checkEval(String(new C().m()), "1");
});

testCase(28, function () {
checkThrows("SyntaxError", "throw 0; class C { #constructor; }");
});

;__ce.end(undefined);
