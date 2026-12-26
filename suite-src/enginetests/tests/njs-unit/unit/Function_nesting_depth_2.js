/*---
description: njs unit::Function_nesting_depth_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
function f() {    var a = 'a';    if (0) { a = 'b' };    function f2() { return a };    return f2};checkEval(f()(), "a");
});

testCase(1, function () {
function f() {    var a = 'a';     if (0) { if (0) {a = 'b'} };    function f2() { return a };    return f2};checkEval(f()(), "a");
});

testCase(2, function () {
checkEval(evalText("function f() { var a = f2(); }"), "undefined");
});

testCase(3, function () {
checkThrows("ReferenceError", function () {
function f() { var a = f2(); } f();
});
});

testCase(4, function () {
checkEval(1 == 2 ? func() : '123', "123");
});

testCase(5, function () {
checkThrows("ReferenceError", function () {
1 == 1 ? func() : '123'
});
});

testCase(6, function () {
function f(){ if (1 == 1) { 1 == 2 ? some_var : '123' } }; checkEval(f(), "undefined");
});

testCase(7, function () {
checkThrows("ReferenceError", function () {
function f(){ if (1 == 1) { 1 == 1 ? some_var : '123' } }; f()
});
});

testCase(8, function () {
function f(){ if (1 == 1) { 1 == 2 ? some_func() : '123' } }; checkEval(f(), "undefined");
});

testCase(9, function () {
checkThrows("ReferenceError", function () {
function f(){ if (1 == 1) { 1 == 1 ? some_func() : '123' } }; f()
});
});

testCase(11, function () {
function  f() {}; f.toString = ()=> 'F'; checkEval(({'F':1})[f], "1");
});

testCase(12, function () {
var a = ''; function f(list) {    function add(v) {a+=v};    list.forEach(function(v) {add(v)});};f(['a', 'b', 'c']); checkEval(a, "abc");
});

testCase(13, function () {
var l = [];var f = function() {     function f2() { l.push(f); l.push(f2); };     l.push(f); l.push(f2);     f2(); }; f(); checkEval(l.every(function(v) {return typeof v == 'function'}), "true");
});

testCase(14, function () {
var l = [];function baz() {  function foo(v) {     function bar() { foo(0); }     l.push(v);     if (v === 1) { bar(); }  }  foo(1);}; baz(); checkEval(l, "1,0");
});

;__ce.end(undefined);
