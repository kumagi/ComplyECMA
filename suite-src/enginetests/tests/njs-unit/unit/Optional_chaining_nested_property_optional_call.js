/*---
description: njs unit::Optional_chaining_nested_property_optional_call
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a: {m: function() {return 42}}};checkEval(o.a.m?.(), "42");
});

testCase(1, function () {
var o = {a: {x: 7, m: function() {return this.x}}};checkEval(o.a.m?.(), "7");
});

testCase(2, function () {
var o = {a: {m: null}}; checkEval(o.a.m?.(), "undefined");
});

testCase(3, function () {
var o = {a: {m: function() {return 42}}};var k = 'a'; checkEval(o[k].m?.(), "42");
});

testCase(4, function () {
var o = {a: {m: function() {return 42}}};var e = 'a'; checkEval(o?.[e].m?.(), "42");
});

testCase(5, function () {
var o = null; checkEval(o?.[0].m?.(), "undefined");
});

testCase(6, function () {
var o = {a: {b: {m: function() {return 99}}}};checkEval(o.a.b.m?.(), "99");
});

testCase(7, function () {
var o = {a: function() { return {b: 42}; }};checkEval(o?.a().b, "42");
});

testCase(8, function () {
var o = null; checkEval(o?.a().b, "undefined");
});

testCase(9, function () {
var o = {a: function() { return {b: 42}; }};checkEval(o?.a?.().b, "42");
});

testCase(10, function () {
var o = null; checkEval(o?.a?.().b, "undefined");
});

;__ce.end(undefined);
