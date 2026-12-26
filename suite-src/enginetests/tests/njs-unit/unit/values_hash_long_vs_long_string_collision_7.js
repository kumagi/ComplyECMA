/*---
description: njs unit::values_hash_long_vs_long_string_collision_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var a = []; a[Symbol.toStringTag] = 'XXX';checkEval(Object.prototype.toString.call(a), "[object XXX]");
});

testCase(1, function () {
checkEval(Object.prototype.toString.call(new Object(true)), "[object Boolean]");
});

testCase(2, function () {
checkEval(Object.prototype.toString.call(new Number(1)), "[object Number]");
});

testCase(3, function () {
checkEval(Object.prototype.toString.call(new Object(1)), "[object Number]");
});

testCase(4, function () {
checkEval(Object.prototype.toString.call(new Object(Symbol())), "[object Symbol]");
});

testCase(5, function () {
checkEval(Object.prototype.toString.call(new Object(Symbol('desc'))), "[object Symbol]");
});

testCase(6, function () {
checkEval(Object.prototype.toString.call(new Object('')), "[object String]");
});

testCase(7, function () {
checkEval(Object.prototype.toString.call(function(){}), "[object Function]");
});

testCase(8, function () {
var f = ()=>1; f[Symbol.toStringTag] = 'α'.repeat(32);var toStr = Object.prototype.toString.call(f); checkEval([toStr, toStr.length], "[object αααααααααααααααααααααααααααααααα],41");
});

testCase(9, function () {
checkEval(Object.prototype.toString.call(/./), "[object RegExp]");
});

testCase(10, function () {
checkEval(Object.prototype.toString.call(Math), "[object Math]");
});

testCase(11, function () {
checkEval(Object.prototype.toString.call(JSON), "[object JSON]");
});

testCase(12, function () {
var p = { a:5 }; var o = Object.create(p); checkEval(o.a, "5");
});

testCase(13, function () {
var p = { a:5 }; var o = Object.create(p);checkEval(o.__proto__ === p, "true");
});

;__ce.end(undefined);
