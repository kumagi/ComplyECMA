/*---
description: njs unit::Optional_chaining_with_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {x: 3, m: function() {return {c: this.x}}};checkEval(o.m?.().c, "3");
});

testCase(1, function () {
var o = {x: 4, m: function() {return {c: this.x}}};checkEval((o.m)?.().c, "4");
});

testCase(2, function () {
var o = {x: 6, m: function() {return {c: this.x}}};checkEval(o?.m?.().c, "6");
});

testCase(3, function () {
var o = {x: 8, m: function() {return {c: this.x}}};checkEval((o?.m)?.().c, "8");
});

testCase(4, function () {
var k = 'm';var o = {x: 9, m: function() {return this.x}};checkEval((o?.[k])(), "9");
});

testCase(5, function () {
checkThrows("TypeError", function () {
var o = null; (o?.m)()
});
});

testCase(6, function () {
var o = {x: 7, t: function(s) {return this.x + s[0]}};checkEval(o.t`!`, "7!");
});

testCase(7, function () {
var o = {a: {b: 1}}; delete o?.a?.b; checkEval(o.a.b, "undefined");
});

testCase(8, function () {
var o = null; checkEval(delete o?.a?.b, "true");
});

;__ce.end(undefined);
