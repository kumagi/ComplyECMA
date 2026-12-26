/*---
description: njs unit::Object_create_15
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = [1,2,3]; Object.defineProperty(a, '1', {configurable:false}); checkEval([a[0], a[1], a.length], "1,2,3");
});

testCase(4, function () {
checkThrows("TypeError", function () {
var a = [1]; Object.defineProperty(a, '1', {get:()=>2});Object.defineProperty(a, 'length', {value:1})
});
});

testCase(5, function () {
checkThrows("TypeError", function () {
var a = [1]; Object.defineProperty(a, '1', {get:()=>2});Object.defineProperty(a, 'length', {enumerable:true})
});
});

testCase(6, function () {
var a = [1]; Object.defineProperty(a, '1', {get:()=>2, configurable:true});Object.defineProperty(a, 'length', {value:1}); checkEval(a[1], "undefined");
});

testCase(7, function () {
var a = [1,2,3]; Object.defineProperty(a, '1', {enumerable:false});checkEval(Object.getOwnPropertyDescriptor(a, '1').enumerable, "false");
});

testCase(8, function () {
var args = (function(a, b, c) {return arguments;})(1,2,3); Object.defineProperty(args, "length", {value:6}); checkEval(args.length, "6");
});

testCase(9, function () {
var get = 'get'; var o = { get }; checkEval(o.get, "get");
});

testCase(10, function () {
var o = { get foo() { return 'bar'; } }; checkEval(o.foo, "bar");
});

testCase(11, function () {
var o = { get get() { return 'bar'; } }; checkEval(o.get, "bar");
});

testCase(12, function () {
var d = Object.getOwnPropertyDescriptor({ get a() { return 'bar'; } }, 'a');checkEval(d.hasOwnProperty('set'), "true");
});

testCase(13, function () {
var o = { get() { return 'bar'; } }; checkEval(o.get(), "bar");
});

testCase(14, function () {
var o = { get lazy() { delete this.lazy; return this.lazy = Math.pow(2,3)} };checkEval(o.lazy, "8");
});

;__ce.end(undefined);
