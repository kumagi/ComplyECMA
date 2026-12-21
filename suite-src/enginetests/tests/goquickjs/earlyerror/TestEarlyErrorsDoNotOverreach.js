/*---
description: go-quickjs TestEarlyErrorsDoNotOverreach
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkEval((0, eval)("function f() { { let x; } var x; }"), "undefined");
});

testCase(1, function () {
checkEval((0, eval)("var x; { let x; }"), "undefined");
});

testCase(2, function () {
checkEval((0, eval)("function f() { var x; { let x; } }"), "undefined");
});

testCase(3, function () {
checkEval((0, eval)("for (var i = 0; i < 1; i++) { let i; }"), "undefined");
});

testCase(4, function () {
checkEval((0, eval)("let a; { var b; }"), "undefined");
});

testCase(5, function () {
checkEval((0, eval)("try {} catch (e) { var e; }"), "undefined");
});

testCase(6, function () {
checkEval((0, eval)("class C { m() { return arguments; } }"), "undefined");
});

testCase(7, function () {
checkEval((0, eval)("class C { a = function () { return arguments; }; }"), "undefined");
});

testCase(8, function () {
checkEval((0, eval)("class C { static { (function () { return arguments; }); } }"), "undefined");
});

testCase(9, function () {
checkEval((0, eval)("class C { get #a() {} set #a(v) {} }"), "undefined");
});

testCase(10, function () {
checkEval((0, eval)("class C { #a; #b() {} }"), "undefined");
});

testCase(11, function () {
checkEval((0, eval)("class C { static m() {} }"), "undefined");
});

testCase(12, function () {
checkEval((x = yield) => {}, "(x = yield) => {}");
});

testCase(13, function () {
checkEval((0, eval)("var await = 1;"), "undefined");
});

;__ce.end(undefined);
