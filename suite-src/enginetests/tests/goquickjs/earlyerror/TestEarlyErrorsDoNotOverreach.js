/*---
description: go-quickjs TestEarlyErrorsDoNotOverreach
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval(evalText("function f() { { let x; } var x; }"), "undefined");
});

testCase(1, function () {
checkEval(evalText("var x; { let x; }"), "undefined");
});

testCase(2, function () {
checkEval(evalText("function f() { var x; { let x; } }"), "undefined");
});

testCase(3, function () {
checkEval(evalText("for (var i = 0; i < 1; i++) { let i; }"), "undefined");
});

testCase(4, function () {
checkEval(evalText("let a; { var b; }"), "undefined");
});

testCase(5, function () {
checkEval(evalText("try {} catch (e) { var e; }"), "undefined");
});

testCase(6, function () {
checkEval(evalText("class C { m() { return arguments; } }"), "undefined");
});

testCase(7, function () {
checkEval(evalText("class C { a = function () { return arguments; }; }"), "undefined");
});

testCase(8, function () {
checkEval(evalText("class C { static { (function () { return arguments; }); } }"), "undefined");
});

testCase(9, function () {
checkEval(evalText("class C { get #a() {} set #a(v) {} }"), "undefined");
});

testCase(10, function () {
checkEval(evalText("class C { #a; #b() {} }"), "undefined");
});

testCase(11, function () {
checkEval(evalText("class C { static m() {} }"), "undefined");
});

testCase(12, function () {
checkEval((x = yield) => {}, "(x = yield) => {}");
});

testCase(13, function () {
checkEval(evalText("var await = 1;"), "undefined");
});

;__ce.end(undefined);
