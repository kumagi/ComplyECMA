/*---
description: njs unit::Optional_chaining_bracket_access
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a: 1}; checkEval(o?.['a'], "1");
});

testCase(1, function () {
var o = null; checkEval(o?.['a'], "undefined");
});

testCase(2, function () {
var o = {f: function() {return 42}}; checkEval(o?.f(), "42");
});

testCase(3, function () {
var o = null; checkEval(o?.f(), "undefined");
});

testCase(4, function () {
var o = { b() { return this._b; }, _b: { c: 42 }};checkEval(o?.b().c, "42");
});

testCase(5, function () {
var o = null;checkEval(o?.b().c, "undefined");
});

testCase(6, function () {
var f = function() {return 42}; checkEval(f?.(), "42");
});

testCase(7, function () {
var f = null; checkEval(f?.(), "undefined");
});

;__ce.end(undefined);
