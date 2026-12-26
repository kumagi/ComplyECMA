/*---
description: njs unit::Object_create_16
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = { get lazy() { delete this.lazy; return this.lazy = Math.pow(2,3)} }; o.lazy;checkEval(Object.getOwnPropertyDescriptor(o, 'lazy').value, "8");
});

testCase(1, function () {
var expr = 'foo'; var o = { get [expr]() { return 'bar'; } }; checkEval(o.foo, "bar");
});

testCase(2, function () {
var o = { get [{toString(){return 'get'}}]() { return 'bar'; } }; checkEval(o.get, "bar");
});

testCase(4, function () {
checkThrows("SyntaxError", "var o = { get foo(v1, v2) { return 'bar'; } }; o.foo");
});

testCase(5, function () {
var o = { baz: 'bar', set foo(v) { this.baz = v; } }; o.foo = 'baz'; checkEval(o.baz, "baz");
});

testCase(6, function () {
var o = { baz: 'bar', set set(v) { this.baz = v; } }; o.set = 'baz'; checkEval(o.baz, "baz");
});

testCase(7, function () {
var expr = 'foo'; var o = { baz: 'bar', set [expr](v) { this.baz = v; } }; o.foo = 'baz'; checkEval(o.baz, "baz");
});

testCase(8, function () {
checkThrows("SyntaxError", "var o = { baz: 'bar', set foo(v1, v2) { this.baz = v; } }; o.foo = 'baz'; o.baz");
});

testCase(9, function () {
var o = { get foo() { return 'bar'; }, set foo(v) { this.baz = v; } }; checkEval(o.foo, "bar");
});

testCase(10, function () {
var expr = 'foo'; var o = { get [expr]() { return 'bar'; }, set [expr](v) { this.baz = v; } }; checkEval(o.foo, "bar");
});

testCase(11, function () {
checkEval(Object.getOwnPropertyDescriptor({get foo() {}}, 'foo').enumerable, "true");
});

testCase(12, function () {
checkEval(Object.getOwnPropertyDescriptor({get foo() {}}, 'foo').configurable, "true");
});

testCase(13, function () {
var p = { a:5 }; var o = Object.create(p);checkEval(Object.getPrototypeOf(o) === p, "true");
});

testCase(14, function () {
var p = { a:5 }; var o = Object.create(p);checkEval(Object.getPrototypeOf(o) === o.__proto__, "true");
});

;__ce.end(undefined);
