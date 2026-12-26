/*---
description: njs unit::Object_create_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {a:"а", b:"б", c:"ц"};checkEval(JSON.stringify(Object.entries(o)), "[[\"a\",\"а\"],[\"b\",\"б\"],[\"c\",\"ц\"]]");
});

testCase(1, function () {
checkEval(JSON.stringify(Object.entries([0])), "[[\"0\",0]]");
});

testCase(2, function () {
var s = new String('αβ'); s.two = null; s[3] = true;checkEval(Object.entries(s), "0,α,1,β,3,true,two,");
});

testCase(3, function () {
checkEval(Object.entries(true), "");
});

testCase(4, function () {
checkThrows("TypeError", function () {
Object.entries()
});
});

testCase(5, function () {
var o = {}; Object.defineProperty(o, 'a', {}); checkEval(o.a, "undefined");
});

testCase(6, function () {
checkEval(Object.defineProperty({}, 'a', {value:1}), "[object Object]");
});

testCase(7, function () {
var o = {}; Object.defineProperty(o, 'a', {value:1}); checkEval(o.a, "1");
});

testCase(8, function () {
var o = {}; Object.defineProperty(o, 'a', Object.create({value:1})); checkEval(o.a, "1");
});

testCase(9, function () {
var o = {}; Object.defineProperty(o, 'a', {writable:'x', enumerable:'y', configurable:'z'});var d = Object.getOwnPropertyDescriptor(o, 'a');checkEval(d.writable && d.enumerable && d.configurable, "true");
});

testCase(10, function () {
var o = {a:1, c:2}; Object.defineProperty(o, 'b', {});checkEval(Object.keys(o), "a,c");
});

testCase(11, function () {
var o = {a:1, c:2};Object.defineProperty(o, 'b', {enumerable:false});checkEval(Object.keys(o), "a,c");
});

testCase(12, function () {
var o = {a:1, c:3};Object.defineProperty(o, 'b', {enumerable:true});checkEval(Object.keys(o), "a,c,b");
});

testCase(13, function () {
var o = {a:1, c:2}; Object.defineProperty(o, 'b', {});checkEval(Object.values(o), "1,2");
});

testCase(14, function () {
var o = {a:1, c:2};Object.defineProperty(o, 'b', {enumerable:false, value:3});checkEval(Object.values(o), "1,2");
});

;__ce.end(undefined);
