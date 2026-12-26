/*---
description: njs unit::Functions_2
info: source=njs license=BSD-2-Clause rev=5dd73bb5
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("{function f() {} {} f() }"), "undefined");
});

testCase(1, function () {
checkThrows("SyntaxError", "{ var f; function f() {} }");
});

testCase(2, function () {
checkThrows("SyntaxError", "{ function f() {} var f; }");
});

testCase(3, function () {
checkThrows("SyntaxError", "{ function f() {} { var f }}");
});

testCase(4, function () {
checkThrows("RangeError", function () {
function f() { return f() } f()
});
});

testCase(5, function () {
checkThrows("SyntaxError", "function () { } f()");
});

testCase(6, function () {
checkEval(evalText("function f() { }"), "undefined");
});

testCase(7, function () {
function f() { }; checkEval(f.length, "0");
});

testCase(9, function () {
function f(...rest) { }; checkEval(f.length, "0");
});

testCase(10, function () {
function f(...rest) { }; var binded = f.bind(this, [1,2]);checkEval(binded.length, "0");
});

testCase(13, function () {
checkThrows("SyntaxError", "function f(a, ...a) { };");
});

;__ce.end(undefined);
