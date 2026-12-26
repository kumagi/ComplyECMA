/*---
description: njs unit::Logical_assignment_getter_setter_short_circuit
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var log = '';var o = {    get x() {log += 'g'; return 1},    set x(v) {log += 's'}};o.x ||= 2;checkEval(log, "g");
});

testCase(1, function () {
var log = '';var o = {    get x() {log += 'g'; return 0},    set x(v) {log += 's'}};o.x ||= 2;checkEval(log, "gs");
});

testCase(2, function () {
var log = '';var o = {    get x() {log += 'g'; return 0},    set x(v) {log += 's'}};o.x &&= 2;checkEval(log, "g");
});

testCase(3, function () {
var log = '';var o = {    get x() {log += 'g'; return 1},    set x(v) {log += 's'}};o.x &&= 2;checkEval(log, "gs");
});

testCase(4, function () {
var o = {};Object.defineProperty(o, 'x', {value: 0, writable: false});checkEval(o.x &&= 1, "0");
});

testCase(5, function () {
var o = {};Object.defineProperty(o, 'x', {value: 2, writable: false});checkEval(o.x ||= 1, "2");
});

testCase(6, function () {
var o = {};Object.defineProperty(o, 'x',    {get: function() {return 0}, set: undefined});checkEval(o.x &&= 1, "0");
});

testCase(7, function () {
var o = {};Object.defineProperty(o, 'x',    {get: function() {return 2}, set: undefined});checkEval(o.x ||= 1, "2");
});

;__ce.end(undefined);
