/*---
description: njs unit::Object_setPrototypeOf
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
Object.setPrototypeOf()
});
});

testCase(1, function () {
checkThrows("TypeError", function () {
Object.setPrototypeOf(null)
});
});

testCase(2, function () {
checkThrows("TypeError", function () {
Object.setPrototypeOf({})
});
});

testCase(3, function () {
checkThrows("TypeError", function () {
Object.setPrototypeOf(Object.preventExtensions({}))
});
});

testCase(4, function () {
checkEval([true, 42, '', Symbol()].every((x) => Object.setPrototypeOf(x, {}) === x), "true");
});

testCase(5, function () {
checkThrows("TypeError", function () {
Object.setPrototypeOf(Object.preventExtensions({}), {})
});
});

testCase(6, function () {
checkThrows("TypeError", function () {
var p = {}, o = Object.create(p); Object.setPrototypeOf(p, o)
});
});

testCase(7, function () {
var p = {}, o = {}; Object.setPrototypeOf(o, p);checkEval(p.isPrototypeOf(o), "true");
});

testCase(8, function () {
var p = {}, o = Object.create(p); Object.setPrototypeOf(o, null);checkEval(Object.getPrototypeOf(o), "null");
});

testCase(9, function () {
checkEval(typeof Object.setPrototypeOf({}, null), "object");
});

testCase(10, function () {
checkEval(Object.setPrototypeOf(Object.getPrototypeOf(''), null).__proto__, "undefined");
});

testCase(11, function () {
var p = {}; var o = Object.create(p);checkEval(p.isPrototypeOf(o), "true");
});

testCase(12, function () {
var pp = {}; var p = Object.create(pp);var o = Object.create(p);checkEval(pp.isPrototypeOf(o), "true");
});

testCase(13, function () {
var p = {}; var o = Object.create(p);checkEval(o.isPrototypeOf(p), "false");
});

testCase(14, function () {
var p = {}; var o = Object.create(p);checkEval(o.isPrototypeOf(), "false");
});

;__ce.end(undefined);
