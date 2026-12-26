/*---
description: njs unit::Object_create_6
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {value:1});Object.defineProperty(o, 'a', {value:2}).a
});
});

testCase(1, function () {
var o = {};Object.defineProperty(o, 'a', {configurable:true});checkEval(Object.defineProperty(o, 'a', {value:1}).a, "1");
});

testCase(2, function () {
var o = {};Object.defineProperty(o, 'a', {configurable:true, get:()=>1});Object.defineProperty(o, 'a', {value:1});var d = Object.getOwnPropertyDescriptor(o, 'a'); checkEval([d.value, d.writable, d.enumerable, d.configurable, d.get, d.set], "1,false,false,true,,");
});

testCase(5, function () {
var o = {}; Object.defineProperty(o, 'a', {get: ()=>1, configurable:true}); Object.defineProperty(o, 'a', {writable:false}); checkEval(o.a, "undefined");
});

testCase(7, function () {
var o = Object.create(Object.defineProperty({}, 'x', { set: function(v) { this.y = v; }})); o.x = 123; checkEval(Object.getOwnPropertyDescriptor(o, 'y').value, "123");
});

testCase(8, function () {
var o = {};Object.defineProperty(o, 'a', { configurable: true, value: 0 });Object.defineProperty(o, 'a', { value: 1 });checkEval(Object.defineProperty(o, 'a', { configurable: false, value: 2 }).a, "2");
});

testCase(9, function () {
checkThrows("TypeError", function () {
var o = {}; Object.defineProperty()
});
});

testCase(10, function () {
checkThrows("TypeError", function () {
var o = {}; Object.defineProperty(o)
});
});

testCase(11, function () {
checkEval(Object.defineProperty(Function.prototype, 'name', {value:'x'}).name, "x");
});

testCase(12, function () {
checkEval(Object.defineProperty(Function.prototype, 'xxx', {value:'x'}).xxx, "x");
});

testCase(13, function () {
checkEval(Object.defineProperty(Object, 'name', {value:'x'}).name, "x");
});

testCase(14, function () {
checkEval(Object.defineProperty(Object.prototype, 'toString', {value:1}).toString, "1");
});

;__ce.end(undefined);
