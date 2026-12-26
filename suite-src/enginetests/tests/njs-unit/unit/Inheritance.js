/*---
description: njs unit::Inheritance
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function Foo() {this.bar = 10;}; Foo.prototype.bar = 42; var v = new Foo(); delete v.bar; checkEval(v.bar, "42");
});

testCase(1, function () {
function Cl(x,y) {this.x = x; this.y = y}; var c = new Cl('a', 'b'); Cl.prototype.z = 1; checkEval(c.z, "1");
});

testCase(4, function () {
var o  = {}; Object.defineProperty(o, 'a', {value:1, configurable:1}); delete o.a; o.a=2; checkEval(o.a, "2");
});

testCase(5, function () {
var a = {}; checkEval(1 in a, "false");
});

testCase(6, function () {
checkEval('a' in {a:1}, "true");
});

testCase(7, function () {
checkEval(Symbol.unscopables in { [Symbol.unscopables]: 1 }, "true");
});

testCase(8, function () {
checkEval(Object(Symbol.toStringTag) in Math, "true");
});

testCase(9, function () {
checkEval('1' in [0,,2], "false");
});

testCase(10, function () {
var o = {}; Object.defineProperty(o, 'a', {get:()=>und}); checkEval('a' in o, "true");
});

testCase(11, function () {
var o = {}; Object.defineProperty(o, 'a', {value:1}); checkEval(({toString(){return 'a'}}) in o, "true");
});

testCase(12, function () {
checkEval('a' in Object.create({a:1}), "true");
});

testCase(14, function () {
checkThrows("TypeError", function () {
var p = new String('test');p.toString = () => { throw new Error('failed') };p in 1
});
});

;__ce.end(undefined);
