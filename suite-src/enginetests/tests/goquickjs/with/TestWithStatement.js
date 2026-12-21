/*---
description: go-quickjs TestWithStatement
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
var o = {x: 1}; var x = 2; with (o) { var r = x } checkEval(String(r), "1");
});

testCase(1, function () {
var x = 1; with ({}) { var r = x } checkEval(String(r), "1");
});

testCase(2, function () {
var o = {x: 1}; var x = 2; with (o) { x = 5 } checkEval([o.x, x].join(","), "5,2");
});

testCase(3, function () {
var o = {}; var x = 2; with (o) { x = 5 } checkEval([o.x, x].join(","), ",5");
});

testCase(4, function () {
var o = {x: 1}; with (o) { var t = typeof x } checkEval(t, "number");
});

testCase(5, function () {
with ({}) { var t = typeof nowhere } checkEval(t, "undefined");
});

testCase(6, function () {
var o = {x: 1}; with (o) { var d = delete x } checkEval([d, o.x].join(","), "true,");
});

testCase(7, function () {
var o = {x: 1}; with (o) { x += 2 } checkEval(String(o.x), "3");
});

testCase(8, function () {
var o = {x: 1}; with (o) { x++ } checkEval(String(o.x), "2");
});

testCase(9, function () {
var o = {f() { return this === o }}; with (o) { var r = f() } checkEval(String(r), "true");
});

testCase(10, function () {
function f() { return this === undefined || this === globalThis }
		  with ({}) { var r = f() } checkEval(String(r), "true");
});

testCase(11, function () {
var n = 0; var o = {get x() { n++; return 1 }};
		  with (o) { x; x; } checkEval(String(n), "2");
});

testCase(12, function () {
var o = {}; var x = "outer";
		  with (o) { var a = x; o.x = "inner"; var b = x } checkEval([a, b].join(","), "outer,inner");
});

testCase(13, function () {
var o = {x: 1}; with (o) { var g = function () { return x } } checkEval(String(g()), "1");
});

testCase(14, function () {
var o = {x: 1}; var g; with (o) { g = () => x } o.x = 7; checkEval(String(g()), "7");
});

testCase(15, function () {
with ({x: 1}) { with ({x: 2}) { var r = x } } checkEval(String(r), "2");
});

testCase(16, function () {
with ({x: 1}) { with ({y: 2}) { var r = x } } checkEval(String(r), "1");
});

testCase(17, function () {
var a = [1]; with (a) { var r = typeof values } checkEval(r, "undefined");
});

testCase(18, function () {
var values = 1; var a = [1]; with (a) { var r = values } checkEval(String(r), "1");
});

testCase(19, function () {
var a = [1]; with (a) { var r = length } checkEval(String(r), "1");
});

testCase(20, function () {
var a = [1]; with (a) { var r = typeof join } checkEval(r, "function");
});

testCase(21, function () {
var o = {x: 1, [Symbol.unscopables]: {x: true}}; var x = 9;
		  with (o) { var r = x } checkEval(String(r), "9");
});

testCase(22, function () {
var o = {x: 1, [Symbol.unscopables]: {x: false}}; var x = 9;
		  with (o) { var r = x } checkEval(String(r), "1");
});

testCase(23, function () {
with ("abc") { var r = length } checkEval(String(r), "3");
});

testCase(24, function () {
checkThrows("TypeError", function () {
with (null) {}
});
});

testCase(25, function () {
checkThrows("TypeError", function () {
with (undefined) {}
});
});

testCase(26, function () {
checkThrows("SyntaxError", "\"use strict\"; with ({}) {}");
});

testCase(27, function () {
checkThrows("SyntaxError", "function f() { \"use strict\"; with ({}) {} }");
});

testCase(28, function () {
checkThrows("SyntaxError", "class C { m() { with ({}) {} } }");
});

;__ce.end(undefined);
