/*---
description: njs unit::Recursive_fibonacci_13
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var b; function F(x) { return {a:x} }function G(y) { b = y; return F }var o = new (new G(3))(5);checkEval(b + ' ' + o.a, "3 5");
});

testCase(1, function () {
var b; function F(x) { return {a:x} }function G(y) { b = y; return F }var o = new new G(3)(5);checkEval(b + ' ' + o.a, "3 5");
});

testCase(2, function () {
var b; function F(x) { return {a:x} }var g = { G: function (y) { b = y; return F } };var o = new new g.G(3)(5);checkEval(b + ' ' + o.a, "3 5");
});

testCase(3, function () {
function a() { return function(x) { return x + 1 } }var b = a(); checkEval(b(2), "3");
});

;__ce.end(undefined);
