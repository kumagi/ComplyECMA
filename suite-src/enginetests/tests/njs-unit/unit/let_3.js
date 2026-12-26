/*---
description: njs unit::let_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
let a; let x = 1;{let x = 2; a = x}checkEval([x, a], "1,2");
});

testCase(1, function () {
let a; let x = 1;if (true) {let x = 2; a = x}checkEval([x, a], "1,2");
});

testCase(2, function () {
var a = 5, b = 10, arr = [];{let a = 4; var b = 1; arr.push(a); arr.push(b)}arr.push(a); arr.push(b); checkEval(arr, "4,1,5,1");
});

testCase(3, function () {
function func() {return x}let x = 123;checkEval(func(), "123");
});

testCase(4, function () {
checkThrows("ReferenceError", function () {
function func() {return x}func();let x = 123
});
});

testCase(5, function () {
function func() {return () => x}let x = 123;checkEval(func()(), "123");
});

testCase(6, function () {
checkEval(evalText("function func() {x = x + 1; let x}"), "undefined");
});

testCase(7, function () {
checkThrows("ReferenceError", function () {
function func() {return () => x}func()();let x = 123;
});
});

testCase(8, function () {
var arr = [];for (var i = 0; i < 10; i++) {    let x = i;    arr.push( (n) => {x += n; return x} );}checkEval([    arr[0](2), arr[1](1), arr[2](4), arr[3](7), arr[4](0),    arr[5](1), arr[6](2), arr[7](5), arr[8](8), arr[9](10)], "2,2,6,10,4,6,8,12,16,19");
});

testCase(9, function () {
var arr = [];for (let i = 0; i < 10; i++) {    arr.push( (n) => {i += n; return i} );}checkEval([    arr[0](2), arr[1](1), arr[2](4), arr[3](7), arr[4](0),    arr[5](1), arr[6](2), arr[7](5), arr[8](8), arr[9](10)], "2,2,6,10,4,6,8,12,16,19");
});

testCase(10, function () {
var arr = [];for (let i = 0; i < 3; i++) {    arr.push(() => i); continue;} checkEval(arr.map(f => f()), "0,1,2");
});

testCase(11, function () {
var arr = [];for (let i = 0; i < 3; i++) {    arr.push(() => i); if (i == 1) continue;} checkEval(arr.map(f => f()), "0,1,2");
});

testCase(12, function () {
var arr = [];outer: for (let i = 0; i < 3; i++) {    for (let j = 0; j < 2; j++) {        arr.push(() => i); continue outer;    }} checkEval(arr.map(f => f()), "0,1,2");
});

testCase(13, function () {
var arr = [];for (let i = 0; i < 3; i++) {    try { continue; } finally { arr.push(() => i); }} checkEval(arr.map(f => f()), "0,1,2");
});

testCase(14, function () {
var arr = [];for (let i = 0, j = 3; i < 3; i++, j++) {    arr.push(() => i + ':' + j); continue;} checkEval(arr.map(f => f()), "0:3,1:4,2:5");
});

;__ce.end(undefined);
