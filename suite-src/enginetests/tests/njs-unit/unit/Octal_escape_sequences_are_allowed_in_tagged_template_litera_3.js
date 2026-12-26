/*---
description: njs unit::Octal_escape_sequences_are_allowed_in_tagged_template_litera_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var f = Array.prototype.join.bind([0, 1, 2]); checkEval(f(), "0,1,2");
});

testCase(1, function () {
var f = Array.prototype.join.bind([0, 1, 2]);var o = { toString: f }; checkEval(o, "0,1,2");
});

testCase(2, function () {
var f = Array.prototype.join.bind([0, 1, 2]); checkEval(f('.'), "0.1.2");
});

testCase(3, function () {
var f = Array.prototype.join.bind([0, 1, 2], '.');var o = { toString: f }; checkEval(o, "0.1.2");
});

testCase(4, function () {
var f = Array.prototype.toString.bind([0, 1, 2]); checkEval(f(), "0,1,2");
});

testCase(5, function () {
var f = Array.prototype.toString.bind([0, 1, 2]);var o = { toString: f }; checkEval(o, "0,1,2");
});

testCase(6, function () {
var f = function F() {};checkEval([f.name, f.bind().name, f.bind().bind().name], "F,bound F,bound bound F");
});

testCase(7, function () {
var f = Object.defineProperty(function() {}, 'name', {value: 'F'});checkEval([f.name, f.bind().name, f.bind().bind().name], "F,bound F,bound bound F");
});

testCase(8, function () {
var f = Object.defineProperty(function() {}, 'name', {value: undefined});checkEval([f.name, f.bind().name, f.bind().bind().name], ",bound ,bound bound ");
});

testCase(9, function () {
var f = Object.defineProperty(function() {}, 'name', {get:()=>'F'});checkEval([f.name, f.bind().name], "F,bound F");
});

testCase(10, function () {
var s = Symbol('F'); var f = Object.defineProperty(function() {}, 'name', {get:()=>s});checkEval([f.name.description, f.bind().name], "F,bound ");
});

testCase(11, function () {
checkEval(/a/[Symbol.replace].bind().name, "bound [Symbol.replace]");
});

testCase(13, function () {
var f = function() {}; f.a = 'a'; checkEval([f.bind().a, f.a], ",a");
});

testCase(14, function () {
var f = function() {}; var bf = f.bind(); bf.b = 'b'; checkEval([f.b, bf.b], ",b");
});

;__ce.end(undefined);
