/*---
description: jint ParameterExpressionScopeTests::TheParameterListDoesNotSeeTheBodysDeclarations
info: source=jint license=BSD-2-Clause rev=ffa78510
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var x = 'o'; var obj = { m(a = x) { var x; return a } }; checkEval(obj.m(), "o");
});

testCase(1, function () {
var x = 'o'; var r; var obj = { set s(v = x) { var x; r = v } }; obj.s = undefined; checkEval(r, "o");
});

testCase(2, function () {
var x = 'o'; class C { constructor(a = x) { var x; this.a = a } } checkEval(new C().a, "o");
});

testCase(3, function () {
var x = 'o'; class C { static m(a = x) { var x; return a } } checkEval(C.m(), "o");
});

testCase(4, function () {
var x = 'o'; class B {} class C extends B { constructor(a = x) { super(); var x; this.a = a } } checkEval(new C().a, "o");
});

testCase(5, function () {
var x = 'o'; checkEval(new Function('a = x', 'var x; return a')(), "o");
});

testCase(6, function () {
var x = 'o'; checkEval(((a = x) => { var x = 'i'; return a + ',' + x })(), "o,i");
});

;__ce.end(undefined);
