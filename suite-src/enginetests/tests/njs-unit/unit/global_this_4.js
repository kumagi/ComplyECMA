/*---
description: njs unit::global_this_4
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = Object([]); checkEval(Object.prototype.toString.call(o), "[object Array]");
});

testCase(1, function () {
checkEval(Object.name, "Object");
});

testCase(2, function () {
checkEval(Object.length, "1");
});

testCase(3, function () {
checkEval(Object.__proto__ === Function.prototype, "true");
});

testCase(4, function () {
checkEval(Object.prototype.constructor === Object, "true");
});

testCase(5, function () {
checkEval(Object.prototype.hasOwnProperty('constructor'), "true");
});

testCase(6, function () {
checkEval(Object.prototype.__proto__ === null, "true");
});

testCase(7, function () {
checkThrows("TypeError", function () {
Object.prototype.__proto__ = {}
});
});

testCase(8, function () {
checkThrows("TypeError", function () {
var o = {}; var o2 = Object.create(o); o.__proto__ = o2
});
});

testCase(9, function () {
checkThrows("TypeError", function () {
Object.prototype.__proto__.f()
});
});

testCase(10, function () {
var obj = Object.create(null); obj.one = 1;var res = [];for (var val in obj) res.push(val); checkEval(res, "one");
});

testCase(11, function () {
var o1 = Object.create(null); o1.one = 1;var o2 = Object.create(o1); o2.two = 2;var o3 = Object.create(o2); o3.three = 3;var res = [];for (var val in o3) res.push(val); checkEval(res, "three,two,one");
});

testCase(12, function () {
var o1 = Object.create(null); o1.one = 1;var o2 = Object.create(o1);var o3 = Object.create(o2); o3.three = 3;var res = [];for (var val in o3) res.push(val); checkEval(res, "three,one");
});

testCase(13, function () {
var o1 = Object.create(null); o1.one = 1;var o2 = Object.create(o1);var o3 = Object.create(o2);var res = [];for (var val in o3) res.push(val); checkEval(res, "one");
});

testCase(14, function () {
var o1 = Object.create(null); o1.one = 1;var o2 = Object.create(o1); o2.two = 2;var o3 = Object.create(o2); o3.three = 3;o3.two = -2; o3.one = -1;var res = [];for (var val in o3) res.push(val); checkEval(res, "three,two,one");
});

;__ce.end(undefined);
