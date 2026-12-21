/*---
description: go-quickjs TestEarlyErrors
info: source=go-quickjs license=MIT rev=68e0be2
includes: [host.js, embedded.js]
flags: [noStrict]
---*/
testCase(0, function () {
checkThrows("SyntaxError", "const x;");
});

testCase(1, function () {
checkThrows("SyntaxError", "let x; let x;");
});

testCase(2, function () {
checkThrows("SyntaxError", "let x; const x = 1;");
});

testCase(3, function () {
checkThrows("SyntaxError", "let let = 1;");
});

testCase(4, function () {
checkThrows("SyntaxError", "\"use strict\"; var x; delete x;");
});

testCase(5, function () {
checkThrows("SyntaxError", "\"use strict\"; with ({}) {}");
});

testCase(6, function () {
checkThrows("SyntaxError", "\"use strict\"; 01;");
});

testCase(7, function () {
checkThrows("SyntaxError", "\"use strict\"; var eval = 1;");
});

testCase(8, function () {
checkThrows("SyntaxError", "\"use strict\"; function f(a, a) {}");
});

testCase(9, function () {
checkThrows("SyntaxError", "(a, a) => {};");
});

testCase(10, function () {
checkThrows("SyntaxError", "return 1;");
});

testCase(11, function () {
checkThrows("SyntaxError", "new.target;");
});

testCase(12, function () {
checkThrows("SyntaxError", "super.x;");
});

testCase(13, function () {
checkThrows("SyntaxError", "break;");
});

testCase(14, function () {
checkThrows("SyntaxError", "continue;");
});

testCase(15, function () {
checkThrows("SyntaxError", "a: a: ;");
});

testCase(16, function () {
checkThrows("SyntaxError", "\"use strict\"; var yield = 1;");
});

testCase(17, function () {
checkThrows("SyntaxError", "({__proto__: 1, __proto__: 2});");
});

testCase(18, function () {
checkThrows("SyntaxError", "/a/gg;");
});

testCase(19, function () {
checkThrows("SyntaxError", "/a/q;");
});

testCase(20, function () {
checkThrows("SyntaxError", "/a/uv;");
});

testCase(21, function () {
checkThrows("SyntaxError", "class C { static prototype() {} }");
});

testCase(22, function () {
checkThrows("SyntaxError", "class C { #a; #a; }");
});

testCase(23, function () {
checkThrows("SyntaxError", "class C { get #a() {} set #a(v) {} get #a() {} }");
});

testCase(24, function () {
checkThrows("SyntaxError", "class C { #constructor; }");
});

testCase(25, function () {
checkThrows("SyntaxError", "class C { constructor = 1; }");
});

testCase(26, function () {
checkThrows("SyntaxError", "class C { static prototype = 1; }");
});

testCase(27, function () {
checkThrows("SyntaxError", "class C { a = arguments; }");
});

testCase(28, function () {
checkThrows("SyntaxError", "class C { static { arguments; } }");
});

testCase(29, function () {
checkThrows("SyntaxError", "function *g() { (x = yield) => {}; }");
});

testCase(30, function () {
checkThrows("SyntaxError", "{ let x; var x; }");
});

testCase(31, function () {
checkThrows("SyntaxError", "for (let x of []) { let x; var x; }");
});

testCase(32, function () {
checkThrows("SyntaxError", "function f() { { let x; var x; } }");
});

testCase(33, function () {
checkThrows("SyntaxError", "while (0) let x;");
});

testCase(34, function () {
checkThrows("SyntaxError", "1 = 2;");
});

;__ce.end(undefined);
