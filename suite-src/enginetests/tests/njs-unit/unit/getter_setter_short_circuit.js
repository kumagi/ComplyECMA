/*---
description: njs unit::getter_setter_short_circuit
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = '';var o = {    get x() {log += 'g'; return 1},    set x(v) {log += 's'}};o.x ??= 2;checkEval(log, "g");
});

testCase(1, function () {
var log = '';var o = {    get x() {log += 'g'; return null},    set x(v) {log += 's'}};o.x ??= 2;checkEval(log, "gs");
});

testCase(2, function () {
var o = {};Object.defineProperty(o, 'x', {value: 0, writable: false});checkEval(o.x ??= 1, "0");
});

testCase(3, function () {
var o = {};Object.defineProperty(o, 'x',    {get: function() {return 0}, set: undefined});checkEval(o.x ??= 1, "0");
});

testCase(5, function () {
var o = {a: 1}; checkEval(o?.a, "1");
});

testCase(6, function () {
var o = null; checkEval(o?.a, "undefined");
});

testCase(7, function () {
checkEval(undefined?.a, "undefined");
});

testCase(8, function () {
var o = {a: {b: 2}}; checkEval(o?.a.b, "2");
});

testCase(9, function () {
var o = null; checkEval(o?.a.b, "undefined");
});

;__ce.end(undefined);
