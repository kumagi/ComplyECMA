/*---
description: njs unit::Object_create_5
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var p = Object.create(Math.abs);Object.defineProperty(p, 'length', {writable: true});p.length = 23; checkEval(p.length, "23");
});

testCase(2, function () {
var o = {};Object.defineProperty(o, 'a', {value:1, configurable:true});delete o.a; checkEval(o.a, "undefined");
});

testCase(3, function () {
var o = {a:1}; delete (o.a); checkEval(o.a, "undefined");
});

testCase(5, function () {
var o = {};Object.defineProperty(o, 'a', Object.create({value:2})); checkEval(o.a, "2");
});

testCase(6, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {configurable:false});Object.defineProperty(o, 'a', {configurable:true})
});
});

testCase(7, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {configurable:false});Object.defineProperty(o, 'a', {enumerable:true})
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {configurable:false});Object.defineProperty(o, 'a', {writable:true})
});
});

testCase(9, function () {
var o = {};Object.defineProperty(o, 'a', {configurable:false});checkEval(Object.defineProperty(o, 'a', {enumerable:false}).a, "undefined");
});

testCase(10, function () {
var o = {};Object.defineProperty(o, 'a', {configurable:false});checkEval(Object.defineProperty(o, 'a', {}).a, "undefined");
});

testCase(11, function () {
var o = {};Object.defineProperty(o, 'a', {configurable:false, writable:true});checkEval(Object.defineProperty(o, 'a', {writable:false}).a, "undefined");
});

testCase(12, function () {
var o = {};Object.defineProperty(o, 'a', {configurable:true, writable:false});checkEval(Object.defineProperty(o, 'a', {writable:true}).a, "undefined");
});

testCase(13, function () {
var o = {};Object.defineProperty(o, 'a', {});checkEval(Object.defineProperty(o, 'a', {}).a, "undefined");
});

testCase(14, function () {
var o = {};Object.defineProperty(o, 'a', {value:1});checkEval(Object.defineProperty(o, 'a', {value:1}).a, "1");
});

;__ce.end(undefined);
