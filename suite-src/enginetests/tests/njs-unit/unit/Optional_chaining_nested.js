/*---
description: njs unit::Optional_chaining_nested
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a: {b: 3}}; checkEval(o?.a?.b, "3");
});

testCase(1, function () {
var o = {a: null}; checkEval(o?.a?.b, "undefined");
});

testCase(2, function () {
var o = null; checkEval(o?.a?.b, "undefined");
});

testCase(3, function () {
var c = 0; var o = null; o?.a; checkEval(c, "0");
});

testCase(4, function () {
var o = null; checkEval(delete o?.a, "true");
});

testCase(5, function () {
var o = null; checkEval(delete o?.['a'], "true");
});

testCase(6, function () {
var o = {a: 1}; delete o?.a; checkEval(o.a, "undefined");
});

testCase(7, function () {
var o = {a: 1}; delete o?.['a']; checkEval(o.a, "undefined");
});

;__ce.end(undefined);
