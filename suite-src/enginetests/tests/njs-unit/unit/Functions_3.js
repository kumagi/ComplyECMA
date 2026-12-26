/*---
description: njs unit::Functions_3
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "(function(a,...a) { })");
});

testCase(2, function () {
checkThrows("SyntaxError", "(function f(a,...a) { })");
});

testCase(3, function () {
function f(a,b) { }; checkEval(f.length, "2");
});

testCase(4, function () {
function f(a,...rest) { }; checkEval(f.length, "1");
});

testCase(5, function () {
checkThrows("SyntaxError", "function f(...) {}");
});

testCase(6, function () {
checkThrows("SyntaxError", "(function (...) {})()");
});

testCase(7, function () {
function f(a,b) { }; var ff = f.bind(f, 1); checkEval(ff.length, "1");
});

testCase(8, function () {
checkEval(Object((new Date(0)).toJSON())+0, "1970-01-01T00:00:00.000Z0");
});

testCase(9, function () {
checkEval(Object((new Array(0)).toString())+0, "0");
});

testCase(10, function () {
checkEval(JSON.parse.length, "2");
});

testCase(11, function () {
checkEval(JSON.parse.bind(JSON, '[]').length, "1");
});

testCase(12, function () {
var o = {}; checkEval(o.hasOwnProperty.length, "1");
});

testCase(13, function () {
checkEval(evalText("var x; function f() { }"), "undefined");
});

testCase(14, function () {
function f() { } checkEval(f(), "undefined");
});

;__ce.end(undefined);
