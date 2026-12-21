/*---
description: go-quickjs TestAnnexBAliasAtTheDeclaration
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((function () { { f = 1; function f() {} } return typeof f })(), "number");
});

testCase(1, function () {
checkEval((function () { var h = () => typeof g, x; { x = h(); function g() {} } return x + "," + typeof g })(), "undefined,function");
});

testCase(2, function () {
checkEval((function () { var r = []; for (var i = 0; i < 2; i++) { r.push(typeof k); { function k() {} } } return r.join() })(), "undefined,function");
});

testCase(3, function () {
checkEval((function () { { function m() { return 1 } m = 2; } return typeof m })(), "function");
});

testCase(4, function () {
checkEval((function () { switch (2) { case 1: function s() {} } return typeof s })(), "undefined");
});

testCase(5, function () {
{ q = 5; function q() {} } checkEval(typeof q, "number");
});

testCase(6, function () {
var t0 = typeof w; { function w() {} } checkEval(t0 + "," + typeof w, "undefined,function");
});

;__ce.end(undefined);
