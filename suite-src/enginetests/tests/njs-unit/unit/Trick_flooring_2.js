/*---
description: njs unit::Trick_flooring_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(Object.assign({x:123}).toString(), "[object Object]");
});

testCase(1, function () {
checkEval(Object.assign({x:123}).x, "123");
});

testCase(2, function () {
checkEval(Object.assign(true), "true");
});

testCase(3, function () {
checkEval(Object.assign(123), "123");
});

testCase(4, function () {
var o1 = {a:1, b:1, c:1}; var o2 = {b:2, c:2}; var o3 = {c:3}; var obj = Object.assign({}, o1, o2, o3); checkEval(Object.values(obj), "1,2,3");
});

testCase(5, function () {
var v1 = 'abc'; var v2 = true; var v3 = 10; var obj = Object.assign({}, v1, null, v2, undefined, v3); checkEval(Object.values(obj), "a,b,c");
});

testCase(6, function () {
checkEval(Object.assign(true, {a:123}), "true");
});

testCase(7, function () {
checkEval(Object.assign(true, {a:123}).a, "123");
});

testCase(8, function () {
var y = Object.create({s:123}); y.z = 456;checkEval(Object.assign({}, y).s, "undefined");
});

testCase(9, function () {
var obj = {s:123}; Object.defineProperty(obj,'p1', {value:12, enumerable:false});checkEval(Object.assign({}, obj).p1, "undefined");
});

testCase(10, function () {
checkThrows("TypeError", function () {
var obj = {s:123}; Object.defineProperty(obj,'x', {value:12, writable:false});Object.assign(obj, {x:4})
});
});

testCase(11, function () {
var obj = {foo:1, get bar() {return 2;}};var copy = Object.assign({}, obj);checkEval(Object.getOwnPropertyDescriptor(copy, 'bar').get, "undefined");
});

testCase(12, function () {
try{var x = Object.defineProperty({}, 'foo',{value:1, writable:false});Object.assign(x, {bar:2}, {foo:2});}catch(error){};checkEval(x.bar, "2");
});

testCase(13, function () {
var a = Object.defineProperty({}, 'a',{get(){Object.defineProperty(this, 'b',{value:2,enumerable:false});return 1}, enumerable:1}); a.b =1;var x = Object.assign({}, a);checkEval(x.b, "undefined");
});

;__ce.end(undefined);
