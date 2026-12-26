/*---
description: njs unit::Object_create_14
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {};Object.defineProperty(o, 'a', {set:function(v){this.aa=v;}, configurable:true});Object.defineProperty(o, 'a', {get:function(){return this.aa}}); o.a = 1; checkEval(o.a, "1");
});

testCase(1, function () {
var o = {};Object.defineProperty(o, 'a', {get:()=>1, configurable:true});checkEval(Object.defineProperty(o, 'a', {value:2}).a, "2");
});

testCase(2, function () {
var o = {};Object.defineProperty(o, 'a', {get:()=>1, configurable:true});Object.defineProperty(o, 'a', {value:2});var d = Object.getOwnPropertyDescriptor(o, 'a');checkEval(d.get === undefined && d.set === undefined, "true");
});

testCase(3, function () {
var o = {};Object.defineProperty(o, 'a', {value:1, configurable:true});Object.defineProperty(o, 'a', {get:()=>2});var d = Object.getOwnPropertyDescriptor(o, 'a');checkEval(d.writable === undefined && d.value === undefined, "true");
});

testCase(5, function () {
var o = [];checkEval(Object.defineProperty(o, 'fill', {get:undefined}).fill, "undefined");
});

testCase(6, function () {
checkThrows("TypeError", function () {
var o = [];Object.defineProperty(o, 'length', {get:undefined})
});
});

testCase(7, function () {
var o = {}; Object.defineProperty(o, 'r', { get: function() { return this.r_value; } }); o.r_value = 1; checkEval(o.r, "1");
});

testCase(8, function () {
var o = {}; Object.defineProperty(o, 'rw', { get: function() { return this.rw_value; }, set: function(x) { this.rw_value = x / 2; } }); o.rw = 10; checkEval(o.rw, "5");
});

testCase(9, function () {
var o = {}; function foo() {}; Object.defineProperty(o, 'a', {get: foo});checkEval(Object.getOwnPropertyDescriptor(o, 'a').get === foo, "true");
});

testCase(10, function () {
var o = {}; Object.defineProperty(o, 'a', {get: undefined});checkEval(JSON.stringify(Object.getOwnPropertyDescriptor(o, 'a')).set, "undefined");
});

testCase(11, function () {
var a = []; Object.defineProperty(a, 4294967294, {value:100}); checkEval([a.hasOwnProperty('4294967294'), a.length, a[4294967294]], "true,4294967295,100");
});

testCase(12, function () {
var a = []; Object.defineProperty(a, 'length', {value:4294967294}); checkEval(a.length, "4294967294");
});

testCase(13, function () {
var a = []; Object.defineProperty(a, 'length', {value:4294967295}); checkEval(a.length, "4294967295");
});

testCase(14, function () {
var a = [1]; Object.defineProperty(a, '1', {get:()=>2}); checkEval([a[0], a[1], a.length], "1,2,2");
});

;__ce.end(undefined);
