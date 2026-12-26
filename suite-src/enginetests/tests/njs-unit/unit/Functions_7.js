/*---
description: njs unit::Functions_7
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function x() {var a = x.arr; x.arr = 123; return a} checkEval([x(),x()], ",123");
});

testCase(1, function () {
var obj;function make(desc) {obj = {'a': 123}}function a(desc) {make()}a(); checkEval(obj.a, "123");
});

testCase(2, function () {
var res;function cls() {    var obj = {'a': 123};    Object.defineProperty(obj, "length", {        get: function() {res = obj}    });    return obj;}var obj = cls();[].includes.call(obj); checkEval(res.a, "123");
});

testCase(3, function () {
function f(){} checkEval(typeof(f), "function");
});

testCase(6, function () {
var arr = [];function fn(one) {    var x = one + 1;    let y = one + 2;    const u = one + 4;    {        {            let z = one + 3;            const v = one + 5;            function f() {                arr.push(one); arr.push(x);                arr.push(y);   arr.push(z);                arr.push(u);   arr.push(v);            }            f();        }    }}fn(1); checkEval(arr, "1,2,3,4,5,6");
});

testCase(7, function () {
function f(){};Object.defineProperty(f, 'length', {set: () => {}});Object.defineProperty(f, 'length', {value: 42});checkEval(f.length, "42");
});

testCase(8, function () {
function f(){}; checkEval(f.name, "f");
});

testCase(9, function () {
function f(){}; Object.defineProperty(f, 'name', {value: 'F'}); checkEval(f.name, "F");
});

testCase(11, function () {
checkEval((function f () { return f.name})(), "f");
});

testCase(12, function () {
var a = function () {}; checkEval(a.name, "a");
});

testCase(13, function () {
checkEval((function () {}).name, "");
});

testCase(14, function () {
var a = (null, function () {}); checkEval(a.name, "");
});

;__ce.end(undefined);
