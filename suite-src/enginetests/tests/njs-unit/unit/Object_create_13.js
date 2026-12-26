/*---
description: njs unit::Object_create_13
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {get:1})
});
});

testCase(1, function () {
var o = {};checkEval(Object.defineProperty(o, 'a', {get:undefined}).a, "undefined");
});

testCase(2, function () {
var o = {};checkEval(Object.defineProperty(o, 'a', {get:function(){return 1}}).a, "1");
});

testCase(3, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {set:1})
});
});

testCase(4, function () {
var o = {};Object.defineProperty(o, 'a', {set:undefined}); checkEval(o.a, "undefined");
});

testCase(6, function () {
var o = {a: 0};Object.defineProperty(o, 'b', {set:function(x){this.a = x / 2;}}); o.b = 4; checkEval(o.a, "2");
});

testCase(7, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {value:undefined});Object.defineProperty(o, 'a', {get:undefined})
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {});Object.defineProperty(o, 'a', {get:undefined})
});
});

testCase(9, function () {
var o = {};Object.defineProperty(o, 'a', {get:undefined});checkEval(Object.defineProperty(o, 'a', {get:undefined}).a, "undefined");
});

testCase(10, function () {
var o = {};Object.defineProperty(o, 'a', {get:undefined});checkEval(Object.defineProperty(o, 'a', {set:undefined}).a, "undefined");
});

testCase(11, function () {
var o = {};Object.defineProperty(o, 'a', {get:undefined});Object.defineProperty(o, 'a', {}); checkEval(o.a, "undefined");
});

testCase(12, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {get:undefined});Object.defineProperty(o, 'a', {set:function(){}})
});
});

testCase(13, function () {
checkThrows("TypeError", function () {
var o = {};Object.defineProperty(o, 'a', {get:undefined});Object.defineProperty(o, 'a', {get:function(){}})
});
});

testCase(14, function () {
var o = {};Object.defineProperty(o, 'a', {get:()=>1, configurable:true});Object.defineProperty(o, 'a', {get:()=>2}); checkEval(o.a, "2");
});

;__ce.end(undefined);
