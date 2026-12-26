/*---
description: njs unit::Optional_chaining_with
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = null; checkEval(o?.a ?? 'default', "default");
});

testCase(1, function () {
var o = {a: 0}; checkEval(o?.a ?? 'default', "0");
});

testCase(2, function () {
var i = 0; var o = null; o?.[i++]; checkEval(i, "0");
});

testCase(3, function () {
var i = 0; var o = null; o?.f(i++); checkEval(i, "0");
});

testCase(4, function () {
var o = {x: 7, m: function() {return this.x}}; checkEval(o.m?.(), "7");
});

testCase(5, function () {
var o = {x: 9, m: function() {return this.x}}; checkEval(o?.m?.(), "9");
});

testCase(6, function () {
var i = 0; var o = {m: null}; o.m?.(i++); checkEval(i, "0");
});

testCase(7, function () {
checkThrows("TypeError", function () {
var o = null; (o?.a).b
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
var o = {a: null}; o?.a.b
});
});

testCase(9, function () {
var o = null; checkEval(o?.().a, "undefined");
});

testCase(10, function () {
var o = function() {return {a: 1}}; checkEval(o?.().a, "1");
});

testCase(11, function () {
checkThrows("TypeError", function () {
var o = {}; o?.()
});
});

testCase(12, function () {
var o = {x: 2, m: function() {return this.x}}; checkEval((o.m)?.(), "2");
});

testCase(13, function () {
var o = {m: function() {return 42}}; checkEval((o?.m)(), "42");
});

testCase(14, function () {
var o = {x: 5, m: function() {return this.x}}; checkEval((o?.m)(), "5");
});

;__ce.end(undefined);
